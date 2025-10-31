import { useState, useEffect } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';

function App() {
  const [data, setData] = useState({
    header: { title: 'My Awesome Dashboard', imageUrl: '' },
    navbar: {
      links: [
        { label: 'Home', url: '#home' },
        { label: 'About', url: '#about' },
        { label: 'Contact', url: '#contact' }
      ]
    },
    footer: {
      email: 'contact@example.com',
      phone: '+1 234 567 8900',
      address: '123 Business Ave, Tech City'
    }
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const saved = localStorage.getItem('dashboardData');
      if (saved) {
        setData(JSON.parse(saved));
      }
    } catch (err) {
      console.log('Using default data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header title={data.header.title} imageUrl={data.header.imageUrl} />
      <Navbar links={data.navbar.links} />
      
      <main className="container mx-auto px-6 py-8 flex-grow">
        <Dashboard data={data} onUpdate={setData} />
        
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Welcome! 👋</h2>
          <p className="text-gray-600 leading-relaxed">
            This dashboard allows you to customize your website's header, navigation, 
            and footer in real-time. All changes are saved to localStorage and will 
            persist across page refreshes!
          </p>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> To enable Cloudinary image uploads, update the 
              cloud name and upload preset in <code>Dashboard.jsx</code>
            </p>
          </div>
        </div>
      </main>
      
      <Footer 
        email={data.footer.email} 
        phone={data.footer.phone} 
        address={data.footer.address} 
      />
    </div>
  );
}

export default App;