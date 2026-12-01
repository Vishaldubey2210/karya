import { useEffect, useRef, useState } from 'react';
import {
  Upload,
  Image as ImageIcon,
  Plus,
  Trash2,
  Pencil,
  Lock,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Package,
  ShoppingBag,
  Mail,
  LogOut,
  RefreshCw,
  LayoutDashboard,
  X,
} from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import { formatINR } from '../utils/currency.js';
import {
  adminLoginRequest,
  adminLogoutRequest,
  fetchAdminDemoConfig,
  adminDemoLoginRequest,
  adminVerifyKeyRequest,
  notifyAdminPortalOpen,
  fetchAdminDashboard,
  migrateCloudinaryAssets,
  fetchMediaGallery,
  uploadMediaToCloudinary,
  fetchProducts,
  createProduct,
  updateAdminProduct,
  deleteProduct,
  fetchOrders,
  fetchContacts,
  updateInquiryStatus,
} from '../services/api.js';

const CATEGORIES = [
  'Electronics',
  'Fashion',
  'Home & Living',
  'Digital Products',
  'Accessories',
];

const EMPTY_PRODUCT = {
  name: '',
  price: '',
  compareAtPrice: '',
  category: 'Electronics',
  stock: '10',
  description: '',
  featured: false,
  active: true,
  imageUrl: '',
  imagePublicId: '',
};

export default function AdminPage() {
  const [adminToken, setAdminToken] = useState(() => sessionStorage.getItem('nexora_admin_token') || '');
  const [loginMode, setLoginMode] = useState('credentials'); // 'credentials' | 'apikey'
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [keyInput, setKeyInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [demoConfig, setDemoConfig] = useState({ enabled: true, demoApiKey: '' });

  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [media, setMedia] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [inquiries, setInquiries] = useState([]);

  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [migratingCloud, setMigratingCloud] = useState(false);

  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);
  const [productFile, setProductFile] = useState(null);
  const [uploadingProductImage, setUploadingProductImage] = useState(false);
  const [showManualImageUrl, setShowManualImageUrl] = useState(false);
  const productFileInputRef = useRef(null);
  const portalOpenNotifiedRef = useRef(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [savingProduct, setSavingProduct] = useState(false);
  const [banner, setBanner] = useState(null);

  const loadDashboardData = async (cred) => {
    const [dashRes, mediaRes, prodRes, orderRes, inqRes] = await Promise.allSettled([
      fetchAdminDashboard(cred),
      fetchMediaGallery(),
      fetchProducts({ includeInactive: true, limit: 50 }),
      fetchOrders(cred),
      fetchContacts(cred),
    ]);

    if (dashRes.status === 'fulfilled') setStats(dashRes.value.data || null);
    if (mediaRes.status === 'fulfilled') setMedia(mediaRes.value.data || []);
    if (prodRes.status === 'fulfilled') setProducts(prodRes.value.data || []);
    if (orderRes.status === 'fulfilled') setOrders(orderRes.value.data || []);
    if (inqRes.status === 'fulfilled') setInquiries(inqRes.value.data || []);
  };

  useEffect(() => {
    if (portalOpenNotifiedRef.current) return;
    portalOpenNotifiedRef.current = true;
    notifyAdminPortalOpen(Boolean(adminToken)).catch(() => {});
  }, []);

  useEffect(() => {
    if (isAuthenticated) return;
    fetchAdminDemoConfig()
      .then((res) => {
        if (res.enabled) {
          setDemoConfig({ enabled: true, demoApiKey: res.demoApiKey || '' });
        }
      })
      .catch(() => {});
  }, [isAuthenticated]);

  const handleDemoAdminLogin = async () => {
    setAuthError('');
    try {
      const res = await adminDemoLoginRequest();
      sessionStorage.setItem('nexora_admin_token', res.token);
      setAdminToken(res.token);
      setIsAuthenticated(true);
    } catch (err) {
      setAuthError(err.response?.data?.message || 'Demo admin login is unavailable.');
    }
  };

  useEffect(() => {
    if (!adminToken) return;
    fetchAdminDashboard(adminToken)
      .then(() => {
        setIsAuthenticated(true);
        loadDashboardData(adminToken);
      })
      .catch((err) => {
        if (err.response?.status === 503) {
          setIsAuthenticated(true);
          loadDashboardData(adminToken);
        } else {
          sessionStorage.removeItem('nexora_admin_token');
          setAdminToken('');
          setIsAuthenticated(false);
        }
      });
  }, [adminToken]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');

    try {
      if (loginMode === 'credentials') {
        const res = await adminLoginRequest(emailInput, passwordInput);
        sessionStorage.setItem('nexora_admin_token', res.token);
        setAdminToken(res.token);
        setIsAuthenticated(true);
      } else {
        const trimmed = keyInput.trim();
        await adminVerifyKeyRequest(trimmed);
        sessionStorage.setItem('nexora_admin_token', trimmed);
        setAdminToken(trimmed);
        setIsAuthenticated(true);
      }
    } catch (err) {
      if (err.response?.status === 503 && loginMode === 'apikey') {
        sessionStorage.setItem('nexora_admin_token', keyInput.trim());
        setAdminToken(keyInput.trim());
        setIsAuthenticated(true);
      } else {
        setAuthError(err.response?.data?.message || 'Invalid admin credentials.');
      }
    }
  };

  const handleLogout = async () => {
    try {
      await adminLogoutRequest();
    } catch {
      // ignore
    }
    sessionStorage.removeItem('nexora_admin_token');
    setAdminToken('');
    setIsAuthenticated(false);
  };

  const handleUploadMedia = async (e) => {
    e.preventDefault();
    if (!selectedFile || uploadingMedia) return;

    setBanner(null);
    setUploadingMedia(true);
    try {
      const res = await uploadMediaToCloudinary(selectedFile, adminToken);
      setProductForm((prev) => ({
        ...prev,
        imageUrl: res.data.url,
        imagePublicId: res.data.publicId || '',
      }));
      setProductFile(null);
      setBanner({
        type: 'success',
        message: 'Uploaded to Cloudinary and attached to your product form!',
      });
      setSelectedFile(null);
      const updated = await fetchMediaGallery();
      setMedia(updated.data || []);
    } catch (err) {
      setBanner({
        type: 'error',
        message:
          err.response?.data?.message ||
          'Cloudinary upload failed. Verify Cloudinary credentials in server/.env.',
      });
    } finally {
      setUploadingMedia(false);
    }
  };

  const handleProductFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setBanner(null);
    setProductFile(file);
    setUploadingProductImage(true);
    try {
      const res = await uploadMediaToCloudinary(file, adminToken);
      setProductForm((prev) => ({
        ...prev,
        imageUrl: res.data.url,
        imagePublicId: res.data.publicId || '',
      }));
      setProductFile(null);
      setMedia((prev) => [res.data, ...prev.filter((item) => item.publicId !== res.data.publicId)]);
      setBanner({
        type: 'success',
        message: 'Image uploaded directly to Cloudinary and ready to publish!',
      });
    } catch (err) {
      setBanner({
        type: 'error',
        message:
          err.response?.data?.message ||
          'Direct Cloudinary upload failed. Verify Cloudinary credentials in environment variables.',
      });
    } finally {
      setUploadingProductImage(false);
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (savingProduct || uploadingProductImage) return;
    setBanner(null);
    setSavingProduct(true);

    try {
      const fd = new FormData();
      fd.append('name', productForm.name);
      fd.append('price', productForm.price);
      fd.append('compareAtPrice', productForm.compareAtPrice || '');
      fd.append('category', productForm.category);
      fd.append('stock', productForm.stock);
      fd.append('description', productForm.description);
      fd.append('featured', String(productForm.featured));
      fd.append('active', String(productForm.active));

      if (productFile) {
        fd.append('image', productFile);
      } else if (productForm.imageUrl) {
        fd.append('imageUrl', productForm.imageUrl);
        fd.append('imagePublicId', productForm.imagePublicId || '');
      }

      if (editingProductId) {
        const res = await updateAdminProduct(editingProductId, fd, adminToken);
        setBanner({ type: 'success', message: res.message || 'Product updated!' });
      } else {
        const res = await createProduct(fd, adminToken);
        setBanner({ type: 'success', message: res.message || 'Product published!' });
      }

      setProductForm(EMPTY_PRODUCT);
      setProductFile(null);
      setShowManualImageUrl(false);
      if (productFileInputRef.current) productFileInputRef.current.value = '';
      setEditingProductId(null);
      await loadDashboardData(adminToken);
    } catch (err) {
      setBanner({
        type: 'error',
        message: err.response?.data?.message || 'Failed to save product.',
      });
    } finally {
      setSavingProduct(false);
    }
  };

  const startEditProduct = (product) => {
    setEditingProductId(product._id);
    setProductForm({
      name: product.name || '',
      price: String(product.price ?? ''),
      compareAtPrice: product.compareAtPrice ? String(product.compareAtPrice) : '',
      category: product.category || 'Electronics',
      stock: String(product.stock ?? 10),
      description: product.description || '',
      featured: Boolean(product.featured),
      active: product.active !== false,
      imageUrl: product.imageUrl || '',
      imagePublicId: product.imagePublicId || '',
    });
    setActiveTab('upload');
  };

  const handleDeleteProduct = async (id) => {
    setBanner(null);
    try {
      await deleteProduct(id, adminToken);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      setBanner({ type: 'success', message: 'Product deleted.' });
    } catch (err) {
      setBanner({
        type: 'error',
        message: err.response?.data?.message || 'Could not delete product.',
      });
    }
  };

  const handleInquiryStatusChange = async (id, nextStatus) => {
    try {
      await updateInquiryStatus(id, nextStatus, adminToken);
      setInquiries((prev) =>
        prev.map((inq) => (inq._id === id ? { ...inq, status: nextStatus } : inq))
      );
      setBanner({ type: 'success', message: `Inquiry marked as ${nextStatus}.` });
    } catch (err) {
      setBanner({
        type: 'error',
        message: err.response?.data?.message || 'Could not update inquiry status.',
      });
    }
  };

  const handleMigrateToCloudinary = async () => {
    if (migratingCloud) return;
    setBanner(null);
    setMigratingCloud(true);
    try {
      const res = await migrateCloudinaryAssets(adminToken);
      setBanner({ type: 'success', message: res.message });
      await loadDashboardData(adminToken);
    } catch (err) {
      setBanner({
        type: 'error',
        message:
          err.response?.data?.message ||
          'Migration failed. Ensure CLOUDINARY_CLOUD_NAME, API_KEY, and API_SECRET match in server env.',
      });
    } finally {
      setMigratingCloud(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <>
        <SeoHead
          title="Admin Portal | Nexora Store"
          description="Secure admin portal for Nexora Store."
          path="/admin"
          robots="noindex, nofollow"
        />
        <section className="mx-auto max-w-md px-4 py-20 sm:px-6">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#101828] text-white">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-bold text-[#111827]">
              Admin Portal Sign In
            </h1>
            <p className="mt-1.5 text-sm text-[#667085]">
              Authenticate with your Admin credentials or server API key.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-1 rounded-lg bg-[#F8FAFC] p-1 border border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => setLoginMode('credentials')}
                className={`rounded-md py-1.5 text-xs font-semibold ${
                  loginMode === 'credentials' ? 'bg-[#101828] text-white' : 'text-[#667085]'
                }`}
              >
                Email &amp; Password
              </button>
              <button
                type="button"
                onClick={() => setLoginMode('apikey')}
                className={`rounded-md py-1.5 text-xs font-semibold ${
                  loginMode === 'apikey' ? 'bg-[#101828] text-white' : 'text-[#667085]'
                }`}
              >
                Admin API Key
              </button>
            </div>

            {authError && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-900"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              {loginMode === 'credentials' ? (
                <>
                  <div>
                    <label htmlFor="adminEmail" className="block text-xs font-semibold text-[#111827]">
                      Admin Email
                    </label>
                    <input
                      id="adminEmail"
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="admin@nexorastore.com"
                      className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3867F5]"
                    />
                  </div>
                  <div>
                    <label htmlFor="adminPass" className="block text-xs font-semibold text-[#111827]">
                      Password
                    </label>
                    <input
                      id="adminPass"
                      type="password"
                      required
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Enter admin password"
                      className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3867F5]"
                    />
                  </div>
                </>
              ) : (
                <div>
                  <label htmlFor="adminKey" className="block text-xs font-semibold text-[#111827]">
                    Admin API Key
                  </label>
                  <input
                    id="adminKey"
                    type="password"
                    required
                    value={keyInput}
                    onChange={(e) => setKeyInput(e.target.value)}
                    placeholder="Enter server ADMIN_API_KEY..."
                    className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3867F5]"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#16386D] px-4 py-3 text-[11px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#111827]"
              >
                Sign In to Admin
              </button>
            </form>

            {demoConfig.enabled && (
              <div className="mt-6 border-t border-[#E5E7EB] pt-5">
                <p className="text-[11px] font-semibold tracking-wider text-[#667085] uppercase">
                  Local Demo Access
                </p>
                {demoConfig.demoApiKey && (
                  <p className="mt-1.5 text-xs text-[#667085]">
                    Demo Key:{' '}
                    <code className="bg-[#F6F6F4] px-2 py-0.5 font-mono text-[#111827]">
                      {demoConfig.demoApiKey}
                    </code>
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleDemoAdminLogin}
                  className="mt-3 w-full border border-[#111827] bg-[#F6F6F4] px-4 py-2.5 text-xs font-semibold text-[#111827] transition-colors hover:bg-[#111827] hover:text-white"
                >
                  Click Here for Demo Admin Login
                </button>
              </div>
            )}
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Admin Dashboard | Nexora Store"
        description="Manage products, Cloudinary media, orders, and inquiries."
        path="/admin"
        robots="noindex, nofollow"
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#111827] sm:text-3xl">
              Nexora Store Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-[#667085]">
              Manage inventory, Cloudinary media, customer inquiries, and orders.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => loadDashboardData(adminToken)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] px-3.5 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F8FAFC]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Logout
            </button>
          </div>
        </div>

        {banner && (
          <div
            role={banner.type === 'error' ? 'alert' : 'status'}
            className={`mt-6 flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
              banner.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            {banner.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
            )}
            <span className="break-all">{banner.message}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-6 flex flex-nowrap gap-2 overflow-x-auto border-b border-[#E5E7EB] pb-4 sm:flex-wrap sm:overflow-visible">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'upload', label: editingProductId ? 'Edit Product' : 'Add Product & Cloudinary', icon: Upload },
            { id: 'catalog', label: `Catalog (${products.length})`, icon: Package },
            { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
            { id: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: Mail },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === id
                  ? 'bg-[#101828] text-white'
                  : 'bg-[#F8FAFC] text-[#667085] hover:text-[#111827]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {[
              { label: 'Total Products', value: stats?.totalProducts ?? products.length },
              { label: 'Low Stock Items', value: stats?.lowStockProducts ?? 0 },
              { label: 'Total Orders', value: stats?.totalOrders ?? orders.length },
              { label: 'New Inquiries', value: stats?.newInquiries ?? inquiries.filter((i) => i.status === 'new').length },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-[#E5E7EB] bg-white p-6"
              >
                <p className="text-xs font-medium text-[#667085]">{card.label}</p>
                <p className="mt-2 font-display text-3xl font-extrabold text-[#111827]">
                  {card.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Upload & Create/Edit Product Tab */}
        {activeTab === 'upload' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
                <div className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-[#3867F5]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#111827]">
                    Upload Photo to Cloudinary
                  </h2>
                </div>
                <form onSubmit={handleUploadMedia} className="mt-4 space-y-4">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/avif"
                    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                    className="block w-full text-xs text-[#667085] file:mr-3 file:rounded-lg file:border-0 file:bg-[#101828] file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-[#3867F5]"
                  />
                  <button
                    type="submit"
                    disabled={!selectedFile || uploadingMedia}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#3867F5] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2952D9] disabled:opacity-60"
                  >
                    {uploadingMedia ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4" aria-hidden="true" />
                        Upload to Cloudinary
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={handleMigrateToCloudinary}
                    disabled={migratingCloud}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#101828] bg-white px-4 py-2 text-xs font-semibold text-[#101828] hover:bg-[#101828] hover:text-white disabled:opacity-60"
                  >
                    {migratingCloud && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
                    Sync All Store Images to My Cloudinary
                  </button>
                </div>

                <div className="mt-6 border-t border-[#E5E7EB] pt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
                    Cloudinary Media ({media.length})
                  </h3>
                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    {media.map((img) => {
                      const isSelected = productForm.imageUrl === img.url;
                      return (
                        <button
                          key={img.publicId}
                          type="button"
                          onClick={() =>
                            setProductForm((prev) => ({
                              ...prev,
                              imageUrl: img.url,
                              imagePublicId: img.publicId,
                            }))
                          }
                          className={`overflow-hidden rounded-lg border-2 ${
                            isSelected ? 'border-[#3867F5]' : 'border-[#E5E7EB]'
                          }`}
                        >
                          <img
                            src={img.url}
                            alt={img.publicId}
                            className="aspect-square h-full w-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Plus className="h-5 w-5 text-[#3867F5]" aria-hidden="true" />
                    <h2 className="font-display text-lg font-bold text-[#111827]">
                      {editingProductId ? 'Edit Product' : 'Create Store Product'}
                    </h2>
                  </div>
                  {editingProductId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProductId(null);
                        setProductForm(EMPTY_PRODUCT);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#667085] hover:text-[#111827]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                      Cancel Edit
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveProduct} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#111827]">Name *</label>
                      <input
                        type="text"
                        required
                        value={productForm.name}
                        onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111827]">Category *</label>
                      <select
                        value={productForm.category}
                        onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#111827]">Price (₹) *</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        required
                        value={productForm.price}
                        onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111827]">Original Price (₹)</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={productForm.compareAtPrice}
                        onChange={(e) =>
                          setProductForm({ ...productForm, compareAtPrice: e.target.value })
                        }
                        className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111827]">Stock</label>
                      <input
                        type="number"
                        min="0"
                        value={productForm.stock}
                        onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111827]">Description *</label>
                    <textarea
                      rows={3}
                      required
                      value={productForm.description}
                      onChange={(e) =>
                        setProductForm({ ...productForm, description: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="block text-xs font-semibold text-[#111827]">
                        Product Image (Uploads directly to Cloudinary) *
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowManualImageUrl((prev) => !prev)}
                        className="text-[11px] font-medium text-[#3867F5] hover:underline"
                      >
                        {showManualImageUrl ? 'Hide URL input' : 'Or paste URL manually'}
                      </button>
                    </div>

                    <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
                      {productForm.imageUrl ? (
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
                          <img
                            src={productForm.imageUrl}
                            alt={productForm.name || 'Uploaded product preview'}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-white text-[#667085]">
                          {uploadingProductImage ? (
                            <Loader2 className="h-5 w-5 animate-spin text-[#3867F5]" aria-hidden="true" />
                          ) : (
                            <ImageIcon className="h-5 w-5" aria-hidden="true" />
                          )}
                          <span className="mt-1 text-[10px] font-medium">
                            {uploadingProductImage ? 'Uploading...' : 'No photo'}
                          </span>
                        </div>
                      )}

                      <div className="min-w-0 flex-1 space-y-2">
                        <input
                          ref={productFileInputRef}
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/avif"
                          disabled={uploadingProductImage}
                          onChange={handleProductFileSelect}
                          className="block w-full text-xs text-[#667085] file:mr-3 file:rounded-lg file:border-0 file:bg-[#101828] file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-[#3867F5] disabled:opacity-60"
                        />

                        {uploadingProductImage ? (
                          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3867F5]">
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                            Uploading image to Cloudinary...
                          </p>
                        ) : productForm.imageUrl ? (
                          <div className="flex flex-wrap items-center gap-3 text-xs">
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Ready on Cloudinary
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setProductForm((prev) => ({
                                  ...prev,
                                  imageUrl: '',
                                  imagePublicId: '',
                                }));
                                setProductFile(null);
                                if (productFileInputRef.current) productFileInputRef.current.value = '';
                              }}
                              className="font-medium text-red-600 hover:underline"
                            >
                              Remove photo
                            </button>
                          </div>
                        ) : (
                          <p className="text-[11px] text-[#667085]">
                            Select a PNG/JPG/WebP file above or tap any photo in Cloudinary Media on the left.
                          </p>
                        )}
                      </div>
                    </div>

                    {showManualImageUrl && (
                      <div className="mt-3 border-t border-[#E5E7EB] pt-3">
                        <label className="block text-[11px] font-semibold text-[#475467]">
                          Manual Image URL (optional)
                        </label>
                        <input
                          type="url"
                          value={productForm.imageUrl}
                          onChange={(e) =>
                            setProductForm({ ...productForm, imageUrl: e.target.value })
                          }
                          placeholder="https://res.cloudinary.com/..."
                          className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-6">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#111827]">
                      <input
                        type="checkbox"
                        checked={productForm.featured}
                        onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                      />
                      Featured product
                    </label>
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#111827]">
                      <input
                        type="checkbox"
                        checked={productForm.active}
                        onChange={(e) => setProductForm({ ...productForm, active: e.target.checked })}
                      />
                      Active in store
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={savingProduct || uploadingProductImage}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3867F5] disabled:opacity-60"
                  >
                    {(savingProduct || uploadingProductImage) && (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    )}
                    {uploadingProductImage
                      ? 'Uploading Image...'
                      : editingProductId
                        ? 'Save Changes'
                        : 'Publish Product'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Catalog Tab */}
        {activeTab === 'catalog' && (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div
                key={p._id}
                className="flex items-center gap-4 rounded-xl border border-[#E5E7EB] bg-white p-4"
              >
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="h-18 w-18 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-[#111827]">{p.name}</h3>
                  <p className="text-xs text-[#667085]">
                    {p.category} · Stock: {p.stock}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#3867F5]">{formatINR(p.price)}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => startEditProduct(p)}
                    aria-label={`Edit ${p.name}`}
                    className="rounded-lg p-2 text-slate-500 hover:bg-[#F8FAFC] hover:text-[#3867F5]"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(p._id)}
                    aria-label={`Delete ${p.name}`}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="mt-8 space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="rounded-xl border border-[#E5E7EB] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#111827]">{order.customerName}</p>
                    <p className="text-xs text-[#667085]">
                      {order.email} · {order.phone}
                    </p>
                  </div>
                  <span className="font-display text-base font-bold text-[#3867F5]">
                    {formatINR(order.totalAmount)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#667085]">Ship to: {order.shippingAddress}</p>
              </div>
            ))}
            {orders.length === 0 && <p className="text-sm text-[#667085]">No orders yet.</p>}
          </div>
        )}

        {/* Inquiries Tab */}
        {activeTab === 'inquiries' && (
          <div className="mt-8 space-y-4">
            {inquiries.map((inq) => (
              <div key={inq._id} className="rounded-xl border border-[#E5E7EB] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#111827]">
                      {inq.name} <span className="font-normal text-[#667085]">({inq.email})</span>
                    </p>
                    <p className="text-xs text-[#667085]">{inq.service}</p>
                  </div>
                  <select
                    value={inq.status}
                    onChange={(e) => handleInquiryStatusChange(inq._id, e.target.value)}
                    aria-label={`Status for ${inq.name}`}
                    className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-semibold text-[#111827]"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <p className="mt-2 text-sm text-[#667085]">{inq.message}</p>
              </div>
            ))}
            {inquiries.length === 0 && <p className="text-sm text-[#667085]">No inquiries yet.</p>}
          </div>
        )}
      </section>
    </>
  );
}
