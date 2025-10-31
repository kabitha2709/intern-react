import React, { useState, useEffect } from 'react';

const Dashboard = ({ data, onUpdate }) => {
  const [formData, setFormData] = useState(data);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setFormData(data);
  }, [data]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);

    setUploading(true);
    const uploadData = new FormData();
    uploadData.append('file', file);
    uploadData.append('upload_preset', 'react_dashboard_upload'); 
    
    try {
      const res = await fetch(
        'https://api.cloudinary.com/v1_1/dvgacnj0o/image/upload', 
        {
          method: 'POST',
          body: uploadData
        }
      );
      const result = await res.json();
      handleChange('header', 'imageUrl', result.secure_url);
      setPreview(null);
      alert('Image uploaded successfully!');
    } catch (err) {
      console.error('Upload error:', err);
      alert('Upload failed. Please check your Cloudinary configuration.');
    } finally {
      setUploading(false);
    }
  };

  const handleChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const handleLinkChange = (index, field, value) => {
    const newLinks = [...formData.navbar.links];
    newLinks[index] = { ...newLinks[index], [field]: value };
    setFormData(prev => ({
      ...prev,
      navbar: { ...prev.navbar, links: newLinks }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      onUpdate(formData);
      localStorage.setItem('dashboardData', JSON.stringify(formData));
      
      alert('Dashboard updated successfully!');
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save. Changes saved locally only.');
      onUpdate(formData);
      localStorage.setItem('dashboardData', JSON.stringify(formData));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-4">
        Dashboard Control Panel
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-blue-800">
            📝 Header Settings
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                value={formData.header.title}
                onChange={(e) => handleChange('header', 'title', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter header title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Header Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full px-4 py-2 border rounded-lg"
                disabled={uploading}
              />
              {uploading && (
                <p className="text-sm text-blue-600 mt-2">Uploading to Cloudinary...</p>
              )}
              {preview && (
                <img 
                  src={preview} 
                  alt="Preview" 
                  className="mt-4 w-32 h-32 rounded-lg object-cover shadow-lg" 
                />
              )}
            </div>
          </div>
        </div>

        <div className="bg-purple-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-purple-800">
            🔗 Navigation Links
          </h3>
          {formData.navbar.links.map((link, index) => (
            <div key={index} className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Link {index + 1} Label
                </label>
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => handleLinkChange(index, 'label', e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                  placeholder={`Link ${index + 1} text`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Link {index + 1} URL
                </label>
                <input
                  type="text"
                  value={link.url}
                  onChange={(e) => handleLinkChange(index, 'url', e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                  placeholder="https://example.com"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-green-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-green-800">
            📞 Footer Contact Info
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={formData.footer.email}
                onChange={(e) => handleChange('footer', 'email', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="contact@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <input
                type="tel"
                value={formData.footer.phone}
                onChange={(e) => handleChange('footer', 'phone', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="+1 234 567 8900"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Address</label>
              <input
                type="text"
                value={formData.footer.address}
                onChange={(e) => handleChange('footer', 'address', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="123 Main St, City, Country"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? 'Saving...' : 'Update Dashboard'}
        </button>
      </form>
    </div>
  );
};

export default Dashboard;