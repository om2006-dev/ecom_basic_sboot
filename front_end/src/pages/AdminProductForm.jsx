import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productApi } from '../api/productApi';

const AdminProductForm = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '10',
    available: true,
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditMode) {
      const fetchProduct = async () => {
        try {
          setLoading(true);
          const data = await productApi.getById(id);
          if (data) {
            setForm({
              name: data.name || '',
              description: data.description || '',
              price: data.price ? data.price.toString() : '',
              quantity: data.quantity ? data.quantity.toString() : '1',
              available: data.available !== false,
            });
            if (data.image) {
              setImagePreview(`data:${data.imageType || 'image/png'};base64,${data.image}`);
            }
          }
        } catch (err) {
          console.error('Failed to load product for edit', err);
          setError('Failed to fetch existing hardware specifications.');
        } finally {
          setLoading(false);
        }
      };

      fetchProduct();
    }
  }, [id, isEditMode]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.description || !form.price || !form.quantity) {
      setError('Please provide all mandatory hardware parameters.');
      return;
    }

    if (!isEditMode && !imageFile) {
      setError('Visual asset imagery file is required for initial product commissioning.');
      return;
    }

    const priceNum = parseFloat(form.price);
    const quantityNum = parseInt(form.quantity, 10);

    if (isNaN(priceNum) || priceNum <= 0) {
      setError('Price must be a valid positive decimal.');
      return;
    }

    if (isNaN(quantityNum) || quantityNum < 1) {
      setError('Stock allocation must be at least 1 unit.');
      return;
    }

    // Format current date as dd-MM-yyyy matching backend @JsonFormat(pattern="dd-MM-yyyy")
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}-${String(
      today.getMonth() + 1
    ).padStart(2, '0')}-${today.getFullYear()}`;

    const productPayload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: priceNum,
      quantity: quantityNum,
      available: form.available,
      date: formattedDate,
    };

    try {
      setSaving(true);
      setError(null);

      if (isEditMode) {
        await productApi.update(id, productPayload, imageFile);
      } else {
        await productApi.add(productPayload, imageFile);
      }

      navigate('/admin');
    } catch (err) {
      console.error('Save failed', err);
      const backendErrors = err.response?.data?.errors;
      if (backendErrors) {
        setError(Object.values(backendErrors).join(' | '));
      } else {
        setError(err.response?.data?.message || 'Failed to save product specification.');
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-2 border-primary-fixed-dim border-t-transparent rounded-full animate-spin"></div>
        <p className="font-mono text-xs text-text-muted uppercase">Querying Component Matrix...</p>
      </div>
    );
  }

  return (
    <main className="flex-grow pt-28 pb-16 px-4 md:px-16 max-w-[1440px] mx-auto w-full min-h-screen">
      {/* Task Header */}
      <div className="flex justify-between items-center mb-8 border-b border-border-subtle pb-4">
        <div>
          <h1 className="font-headline-md text-2xl md:text-3xl text-primary tracking-tight uppercase">
            {isEditMode ? `EDIT COMPONENT #${id}` : 'INITIALIZE NEW COMPONENT'}
          </h1>
          <p className="font-mono text-xs text-text-muted mt-1">
            Configure technical parameters, pricing matrix, and imagery.
          </p>
        </div>

        <Link
          to="/admin"
          className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors text-xs font-mono"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>CANCEL</span>
        </Link>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-error/15 border border-error rounded-sm flex items-center gap-2.5 text-error text-xs font-mono">
          <span className="material-symbols-outlined text-sm">error</span>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Primary Details */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Specifications Card */}
          <div className="bg-surface-panel border border-border-subtle rounded-DEFAULT p-6 md:p-8 flex flex-col gap-6 shadow-xl">
            <h2 className="font-headline-md text-lg text-primary border-b border-border-subtle pb-3">
              TECHNICAL SPECIFICATIONS
            </h2>

            <div className="flex flex-col gap-2 font-mono text-xs">
              <label className="font-label-caps text-on-surface-variant" htmlFor="product-name">
                COMPONENT NAME
              </label>
              <input
                id="product-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. ENIGMA Specter Optical Mechanical Keyboard"
                className="bg-surface-charcoal border border-border-subtle rounded-sm px-4 py-3 text-primary text-xs font-mono focus:border-primary-fixed-dim outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2 font-mono text-xs">
              <label className="font-label-caps text-on-surface-variant" htmlFor="product-desc">
                TECHNICAL DESCRIPTION &amp; SPECIFICATIONS
              </label>
              <textarea
                id="product-desc"
                rows={5}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Detail the technical specifications, actuation force, materials, and acoustic properties..."
                className="bg-surface-charcoal border border-border-subtle rounded-sm px-4 py-3 text-primary text-xs font-mono focus:border-primary-fixed-dim outline-none transition-colors resize-y"
              ></textarea>
            </div>
          </div>

          {/* Pricing & Stock Card */}
          <div className="bg-surface-panel border border-border-subtle rounded-DEFAULT p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 shadow-xl font-mono text-xs">
            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-on-surface-variant" htmlFor="product-price">
                UNIT PRICE (USD)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-primary-fixed-dim font-bold">
                  $
                </span>
                <input
                  id="product-price"
                  type="number"
                  step="0.01"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="249.00"
                  className="bg-surface-charcoal border border-border-subtle rounded-sm w-full pl-8 pr-4 py-3 text-primary font-mono text-xs focus:border-primary-fixed-dim outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-on-surface-variant" htmlFor="product-stock">
                DEPOT STOCK ALLOCATION
              </label>
              <input
                id="product-stock"
                type="number"
                min="1"
                required
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                placeholder="10"
                className="bg-surface-charcoal border border-border-subtle rounded-sm px-4 py-3 text-primary font-mono text-xs focus:border-primary-fixed-dim outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Media & Status */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Visual Assets Upload Card */}
          <div className="bg-surface-panel border border-border-subtle rounded-DEFAULT p-6 flex flex-col gap-4 shadow-xl">
            <h2 className="font-label-caps text-xs text-on-surface-variant flex justify-between items-center">
              <span>VISUAL ASSETS</span>
              <span className="font-mono text-[10px] text-text-muted">{imageFile ? '1 Selected' : isEditMode ? 'Current Active' : '0/1'}</span>
            </h2>

            <label className="border-2 border-dashed border-border-subtle hover:border-primary-fixed-dim bg-surface-charcoal rounded-sm flex flex-col items-center justify-center p-6 gap-3 cursor-pointer transition-colors group relative overflow-hidden min-h-[160px]">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />

              {imagePreview ? (
                <div className="relative w-full h-32 overflow-hidden rounded">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover rounded"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-primary font-mono text-[11px]">
                    Click to replace asset
                  </div>
                </div>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[32px] text-on-surface-variant group-hover:text-primary-fixed-dim transition-colors">
                    cloud_upload
                  </span>
                  <div className="text-center">
                    <p className="font-mono text-xs text-text-primary">Upload High-Res Imagery</p>
                    <p className="font-mono text-[10px] text-text-muted mt-0.5">PNG, JPG, WEBP</p>
                  </div>
                </>
              )}
            </label>
          </div>

          {/* Status Toggle Card */}
          <div className="bg-surface-panel border border-border-subtle rounded-DEFAULT p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-label-caps text-xs text-text-primary">AVAILABILITY PROTOCOL</h3>
                <p className="font-mono text-[11px] text-text-muted mt-0.5">Toggle global customer visibility</p>
              </div>

              <input
                type="checkbox"
                id="avail-toggle"
                checked={form.available}
                onChange={(e) => setForm({ ...form, available: e.target.checked })}
                className="w-5 h-5 rounded bg-surface-charcoal border-border-subtle text-primary-fixed-dim focus:ring-0 cursor-pointer"
              />
            </div>

            <div className="mt-4 flex items-center gap-2 font-mono text-xs">
              <div
                className={`w-2 h-2 rounded-full ${
                  form.available ? 'bg-primary-fixed-dim animate-pulse' : 'bg-error'
                }`}
              ></div>
              <span className={form.available ? 'text-primary-fixed-dim' : 'text-error'}>
                {form.available ? 'ACTIVE IN HARDWARE ARSENAL' : 'OFFLINE / HIDDEN'}
              </span>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={saving}
              className="w-full btn-primary py-4 rounded-sm flex items-center justify-center gap-2 text-xs shadow-[0_0_20px_rgba(144,255,0,0.25)] disabled:opacity-50"
            >
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#0a0a0a] border-t-transparent rounded-full animate-spin"></div>
                  <span>COMMISSIONING DATA...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">save</span>
                  <span>{isEditMode ? 'UPDATE COMPONENT SPEC' : 'COMMISSION COMPONENT'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </main>
  );
};

export default AdminProductForm;
