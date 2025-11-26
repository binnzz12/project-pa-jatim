class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-2xl font-bold mb-4">Terjadi Kesalahan</h1>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-[var(--secondary-color)] rounded-lg hover:bg-[var(--primary-color)]"
            >
              Muat Ulang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [showLoginModal, setShowLoginModal] = React.useState(false);
    const [isAdmin, setIsAdmin] = React.useState(false);

    React.useEffect(() => {
      const adminToken = localStorage.getItem('adminToken');
      if (adminToken) {
        setIsAdmin(true);
      }
    }, []);

    return (
      <div className="min-h-screen" data-name="app" data-file="app.js">
        <Header onLoginClick={() => setShowLoginModal(true)} isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
        <HeroSection />
        <NewsPreview />
        <PortfolioPreview />
        <Footer />
        {showLoginModal && (
          <LoginModal 
            onClose={() => setShowLoginModal(false)} 
            onLoginSuccess={() => {
              setIsAdmin(true);
              setShowLoginModal(false);
            }}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);