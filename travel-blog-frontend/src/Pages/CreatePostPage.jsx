// src/Pages/CreatePostPage.jsx
import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import exifr from 'exifr';
import blogApi from '../api/blogApi';
import '../styles/CreatePostPage.css';

function CreatePostPage() {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    destination: '',
    category: 'Adventure',
    experienceType: 'Nature',
    excerpt: '',
    content: '',
    imageUrl: '',
    authorSpent: '',
    tags: ''
  });

  const [nlpPreview, setNlpPreview] = useState(null);
  const [exifData, setExifData] = useState(null);
  const [exifError, setExifError] = useState(null);
  const [selectedPhotoName, setSelectedPhotoName] = useState('');
  const [verifyingExif, setVerifyingExif] = useState(false);
  const photoInputRef = useRef(null);

  const handlePhotoFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setExifError(null);
    setSelectedPhotoName(file.name);
    try {
      setVerifyingExif(true);
      const parsed = await exifr.parse(file, { gps: true }).catch(() => null);
      const res = await blogApi.verifyExifMetadata({
        destination: formData.destination || '',
        filename: file.name,
        extractedExif: parsed || {},
      });
      setExifData(res);
    } catch (err) {
      console.error('EXIF file extraction failed:', err);
      setExifError(err.message || 'Could not extract EXIF metadata from the selected photo.');
    } finally {
      setVerifyingExif(false);
      e.target.value = '';
    }
  };

  const handleVerifyExif = async () => {
    if (!formData.imageUrl.trim()) {
      setExifError('Paste an image URL or upload an original photo file to extract EXIF GPS.');
      return;
    }

    setExifError(null);
    try {
      setVerifyingExif(true);
      const res = await blogApi.verifyExifMetadata({
        destination: formData.destination || '',
        imageUrl: formData.imageUrl.trim(),
      });
      setExifData(res);
    } catch (err) {
      console.error('EXIF verification failed:', err);
      setExifError(err.message || 'EXIF verification failed for this image URL.');
    } finally {
      setVerifyingExif(false);
    }
  };
  const [previewing, setPreviewing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePreviewNlpTags = async () => {
    if (!formData.title) {
      setError('Please provide a title first to generate AI tags.');
      return;
    }
    setError(null);
    setPreviewing(true);
    try {
      const data = await blogApi.previewNlpTags({
        title: formData.title,
        excerpt: formData.excerpt,
        content: formData.content
      });
      setNlpPreview(data);
      if (data.nlpTags) {
        setFormData(prev => ({
          ...prev,
          tags: Array.from(new Set([...(prev.tags ? prev.tags.split(',') : []), ...data.nlpTags])).join(', '),
          category: data.category || prev.category
        }));
      }
    } catch (err) {
      console.error('Failed to preview AI tags:', err);
      setError('Failed to generate AI tags. Ensure title and content are entered.');
    } finally {
      setPreviewing(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const tagsArray = formData.tags
        .split(',')
        .map(t => t.trim())
        .filter(t => t !== '');

      const postToCreate = {
        title: formData.title,
        author: formData.author || 'Explorer',
        destination: formData.destination || 'Global',
        category: formData.category,
        experienceType: formData.experienceType,
        excerpt: formData.excerpt,
        content: formData.content,
        imageUrl: formData.imageUrl,
        tags: tagsArray,
        date: new Date(),
        ...(formData.authorSpent && Number(formData.authorSpent) > 0
          ? { authorSpent: { amount: Number(formData.authorSpent), currency: 'INR' } }
          : {}),
        ...(exifData ? { exifData } : {}),
      };

      const newPost = await blogApi.createPost(postToCreate);
      setSuccess(true);
      setTimeout(() => navigate(`/blog/${newPost._id || newPost.id}`), 1800);
    } catch (err) {
      console.error('Error creating post:', err);
      setError(err.response?.data?.message || err.message || 'Failed to create post.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post-page container animate-fade-in">
      <div className="page-header text-center">
        <h1>Publish New Travel Adventure</h1>
        <p className="subtitle">
          Share your travel experience below. We'll automatically discover the best tags and keywords for your story!
        </p>
      </div>

      <div className="form-layout">
        <form onSubmit={handleSubmit} className="post-form glass-card">
          <div className="form-grid">
            <div className="form-group span-2">
              <label htmlFor="title"><i className="fa-solid fa-heading"></i> Post Title *</label>
              <input 
                type="text" 
                id="title" 
                name="title" 
                value={formData.title} 
                onChange={handleChange} 
                required 
                placeholder="e.g. Trekking the Hidden Valleys of Iceland" 
              />
            </div>

            <div className="form-group">
              <label htmlFor="author"><i className="fa-solid fa-user"></i> Author Name</label>
              <input 
                type="text" 
                id="author" 
                name="author" 
                value={formData.author} 
                onChange={handleChange} 
                placeholder="e.g. Elena Rostova" 
              />
            </div>

            <div className="form-group">
              <label htmlFor="destination"><i className="fa-solid fa-location-dot"></i> Destination Location</label>
              <input 
                type="text" 
                id="destination" 
                name="destination" 
                value={formData.destination} 
                onChange={handleChange} 
                placeholder="e.g. Reykjavik, Iceland" 
              />
            </div>

            <div className="form-group">
              <label htmlFor="category"><i className="fa-solid fa-list"></i> Category</label>
              <select id="category" name="category" value={formData.category} onChange={handleChange}>
                <option value="Adventure">Adventure & Hiking</option>
                <option value="Coastal & Islands">Coastal & Islands</option>
                <option value="Culture & Heritage">Culture & Heritage</option>
                <option value="Budget Backpacking">Budget Backpacking</option>
                <option value="Luxury & Wellness">Luxury & Wellness</option>
                <option value="Food & Culinary">Food & Culinary</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="experienceType"><i className="fa-solid fa-compass"></i> Experience Focus</label>
              <select id="experienceType" name="experienceType" value={formData.experienceType} onChange={handleChange}>
                <option value="Cuisine">🍱 Cuisine & Dining</option>
                <option value="Stay">🏨 Stays & Resorts</option>
                <option value="Nature">🏔️ Nature & Hiking</option>
                <option value="General">🗺️ General Experience</option>
              </select>
            </div>

            <div className="form-group span-2">
              <label htmlFor="authorSpent"><i className="fa-solid fa-indian-rupee-sign"></i> Your Trip Spend (INR, Optional)</label>
              <input
                type="number"
                id="authorSpent"
                name="authorSpent"
                min="1"
                value={formData.authorSpent}
                onChange={handleChange}
                placeholder="e.g. 25000 (defaults to ₹40,000 if left blank)"
              />
            </div>

            <div className="form-group span-2">
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap'}}>
                <label htmlFor="imageUrl"><i className="fa-solid fa-image"></i> Photo Cover & Proof of Travel</label>
                <div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoFileChange}
                    style={{display: 'none'}}
                  />
                  <button
                    type="button"
                    className="btn btn-glass btn-small"
                    onClick={() => photoInputRef.current?.click()}
                    disabled={verifyingExif}
                    style={{padding: '4px 12px', fontSize: '0.78rem'}}
                  >
                    <i className="fa-solid fa-upload"></i> Upload Photo EXIF
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-glass btn-small"
                    onClick={handleVerifyExif}
                    disabled={verifyingExif}
                    style={{padding: '4px 12px', fontSize: '0.78rem'}}
                  >
                    <i className={`fa-solid fa-camera ${verifyingExif ? 'fa-spin' : ''}`}></i>
                    {verifyingExif ? 'Parsing EXIF...' : 'Extract EXIF GPS'}
                  </button>
                </div>
              </div>
              <input 
                type="text" 
                id="imageUrl" 
                name="imageUrl" 
                value={formData.imageUrl} 
                onChange={handleChange} 
                placeholder="https://images.unsplash.com/photo-..." 
              />
              {selectedPhotoName && (
                <div style={{fontSize: '0.78rem', color: '#64748b', marginTop: '6px'}}>
                  Checked photo file: {selectedPhotoName}
                </div>
              )}
              {exifError && (
                <div className="error-message" style={{marginTop: '10px', padding: '10px 14px', fontSize: '0.82rem'}}>
                  {exifError}
                </div>
              )}
              {exifData && (
                <div
                  className="ios-glass-card"
                  style={{
                    padding: '12px 16px',
                    marginTop: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    fontSize: '0.82rem',
                    background: exifData.verified ? 'rgba(236, 253, 245, 0.9)' : 'rgba(255, 251, 235, 0.95)',
                  }}
                >
                  <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                    <span
                      className={`ios-glass-icon ${exifData.verified ? 'ios-glass-icon-emerald' : ''}`}
                      style={{
                        width: '32px',
                        height: '32px',
                        fontSize: '0.85rem',
                        ...(exifData.verified ? {} : { background: 'rgba(245, 158, 11, 0.18)', color: '#b45309' }),
                      }}
                    >
                      <i className={`fa-solid ${exifData.verified ? 'fa-circle-check' : 'fa-triangle-exclamation'}`}></i>
                    </span>
                    <div>
                      <strong style={{color: exifData.verified ? '#059669' : '#b45309'}}>
                        {exifData.verified ? '📸 EXIF Verified Proof of Travel' : '⚠️ No GPS EXIF Found'}
                      </strong>
                      <div style={{color: '#475569'}}>
                        {exifData.verified
                          ? `${exifData.gpsLocation}${exifData.cameraModel ? ` • ${exifData.cameraModel}` : ''}${exifData.dateTaken ? ` • ${exifData.dateTaken}` : ''}`
                          : exifData.statusMessage}
                      </div>
                    </div>
                  </div>
                  <span className={`badge ${exifData.verified ? 'badge-emerald' : 'badge-amber'}`}>
                    Trust Score {exifData.trustScore ?? 0}%
                  </span>
                </div>
              )}
            </div>

            <div className="form-group span-2">
              <label htmlFor="excerpt"><i className="fa-solid fa-quote-left"></i> Short Excerpt / Summary *</label>
              <textarea 
                id="excerpt" 
                name="excerpt" 
                rows="2" 
                value={formData.excerpt} 
                onChange={handleChange} 
                required 
                placeholder="Brief captivating teaser of your journey..."
              ></textarea>
            </div>

            <div className="form-group span-2">
              <label htmlFor="content"><i className="fa-solid fa-align-left"></i> Story Content (HTML Supported) *</label>
              <textarea 
                id="content" 
                name="content" 
                rows="8" 
                value={formData.content} 
                onChange={handleChange} 
                required 
                placeholder="Share your travel experiences, recommendations, tips..."
              ></textarea>
            </div>

            <div className="form-group span-2">
              <div className="tags-label-row">
                <label htmlFor="tags"><i className="fa-solid fa-hashtag"></i> Tags (Comma-Separated)</label>
                <button 
                  type="button" 
                  className="btn btn-glass btn-small ai-tag-btn"
                  onClick={handlePreviewNlpTags}
                  disabled={previewing}
                >
                  <i className={`fa-solid fa-wand-magic-sparkles ${previewing ? 'fa-spin' : ''}`}></i>
                  {previewing ? 'Finding tags...' : 'Suggest Tags'}
                </button>
              </div>
              <input 
                type="text" 
                id="tags" 
                name="tags" 
                value={formData.tags} 
                onChange={handleChange} 
                placeholder="e.g. Iceland, Aurora, Hiking, Photography" 
              />
            </div>
          </div>

          {/* Gemini AI Preview Box */}
          {nlpPreview && (
            <div className="nlp-preview-box">
              <h4><i className="fa-solid fa-brain"></i> Suggested Tags & Summary:</h4>
              <div className="preview-tags">
                <strong>Discovered Tags:</strong>
                <div className="tags-flex">
                  {nlpPreview.nlpTags?.map((t, i) => (
                    <span key={i} className="tag-pill nlp-tag-pill">#{t}</span>
                  ))}
                </div>
              </div>
              {nlpPreview.metaDescription && (
                <div className="preview-meta">
                  <strong>Summary Preview:</strong> "{nlpPreview.metaDescription}"
                </div>
              )}
            </div>
          )}

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">🎉 Story published successfully! Tags have been generated automatically.</div>}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <><i className="fa-solid fa-spinner fa-spin"></i> Publishing...</> : <><i className="fa-solid fa-paper-plane"></i> Publish Story</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePostPage;