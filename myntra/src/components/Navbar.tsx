import {
  MDBNavbar,
  MDBContainer,
  MDBNavbarBrand,
  MDBNavbarToggler,
  MDBCollapse,
  MDBNavbarNav,
  MDBNavbarItem,
  MDBIcon,
  MDBInput,
  MDBBadge,
  MDBDropdown,
  MDBDropdownToggle,
  MDBDropdownMenu,
} from 'mdb-react-ui-kit';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import logo from '../assets/logo.jpg';
import profile from '../assets/profile.png';
import { clearCart } from '../store/cartSlice';
import { useState, useEffect } from 'react';

interface User {
  username: string;
  email: string;
}

function Navbar() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [user, setUser] = useState<User | null>(
    JSON.parse(localStorage.getItem('loggedInUser') || 'null')
  );

  // Listen to changes in localStorage for login/logout
  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
      setUser(storedUser);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
    dispatch(clearCart());
    navigate('/');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.target as HTMLButtonElement;
    target.style.backgroundColor = '#e6396a';
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.target as HTMLButtonElement;
    target.style.backgroundColor = '#ff3f6c';
  };

  const dropdownItemStyle = {
    padding: '12px 20px',
    fontSize: '14px',
    color: '#282c3f',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  };

  const handleItemHover = (e: React.MouseEvent<HTMLDivElement, MouseEvent>, enter: boolean) => {
    const target = e.currentTarget as HTMLDivElement;
    target.style.backgroundColor = enter ? '#fafaf8ff' : 'transparent';
  };

  return (
    <MDBNavbar expand='lg' light bgColor='light' className='py-2'>
      <MDBContainer fluid className='px-4'>
        {/* Logo → Home */}
        <MDBNavbarBrand>
          <span className="navbar-brand d-flex align-items-center">
            <Link to="/" className="text-decoration-none">
              <img src={logo} height="80" alt="Logo" loading="lazy" />
            </Link>
          </span>
        </MDBNavbarBrand>

        <MDBNavbarToggler aria-controls='navbarNav' aria-expanded='false' aria-label='Toggle navigation'>
          <MDBIcon icon='bars' fas />
        </MDBNavbarToggler>

        <MDBCollapse navbar>
          <MDBNavbarNav className='me-auto'>
            <MDBNavbarItem><Link to="/category/men" className='nav-link fw-bold text-dark'>MEN</Link></MDBNavbarItem>
            <MDBNavbarItem><Link to="/category/women" className='nav-link fw-bold text-dark'>WOMEN</Link></MDBNavbarItem>
            <MDBNavbarItem><Link to="/category/kids" className='nav-link fw-bold text-dark'>KIDS</Link></MDBNavbarItem>
            <MDBNavbarItem><Link to="/home-living" className='nav-link fw-bold text-dark'>HOME & LIVING</Link></MDBNavbarItem>
            <MDBNavbarItem><Link to="/beauty" className='nav-link fw-bold text-dark'>BEAUTY</Link></MDBNavbarItem>
            <MDBNavbarItem>
              <Link to="/studio" className='nav-link fw-bold text-dark'>
                STUDIO
                <span className='badge bg-danger ms-1' style={{ fontSize: '10px' }}>NEW</span>
              </Link>
            </MDBNavbarItem>
          </MDBNavbarNav>
        </MDBCollapse>

        {/* Search Bar and Profile Section */}
        <div className='d-flex align-items-center ms-auto'>
          <div className='position-relative me-4' style={{ width: '400px' }}>
            <MDBIcon
              fas
              icon='search'
              className='position-absolute'
              style={{ left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#666', zIndex: 10 }}
            />
            <MDBInput
              type='search'
              placeholder='Search for products, brands and more'
              className='ps-5'
              style={{ backgroundColor: '#f5f5f6', border: 'none', borderRadius: '4px', fontSize: '14px' }}
            />
          </div>

          <div className='d-flex align-items-center'>
            {/* Profile Dropdown */}
            <MDBDropdown>
              <MDBDropdownToggle tag='a' style={{ cursor: 'pointer' }}>
                <div className='d-flex align-items-center'>
                  <img src={profile} alt='Profile' style={{ width: '24px', height: '24px', marginRight: '5px' }} />
                  <span style={{ fontSize: '12px', color: '#282c3f' }}>
                    {user ? user.username : 'Profile'}
                  </span>
                  <MDBIcon fas icon='caret-down' className='ms-1' style={{ fontSize: '12px', color: '#282c3f' }} />
                </div>
              </MDBDropdownToggle>

              <MDBDropdownMenu style={{ minWidth: '280px', padding: '0', border: '1px solid #e0e0e0', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                {user ? (
                  <>
                    {/* User Greeting */}
                    <div style={{ 
                      padding: '16px 20px', 
                      borderBottom: '1px solid #f0f0f0',
                      background: 'linear-gradient(45deg, #ff3f6c, #6bfff5ff)',
                      color: 'white',
                      borderRadius: '8px 8px 0 0'
                    }}>
                      <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>Welcome</div>
                      <div style={{ fontSize: '14px', opacity: '0.9' }}>Hi, {user.username}</div>
                      <div style={{ fontSize: '12px', opacity: '0.8' }}>{user.email}</div>
                    </div>

                    {/* Menu Items */}
                    {[
                      { label: 'Orders', icon: 'box', path: '/orders' },
                      { label: 'Wishlist', icon: 'heart', path: '/wishlist' },
                      { label: 'Gift Cards', icon: 'gift', path: '/gift-cards' },
                      { label: 'Profile', icon: 'user', path: '/profile' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        style={dropdownItemStyle}
                        onClick={() => navigate(item.path)}
                        onMouseEnter={(e) => handleItemHover(e, true)}
                        onMouseLeave={(e) => handleItemHover(e, false)}
                      >
                        <MDBIcon fas icon={item.icon} className='me-3' style={{ color: '#ff3f6c', width: '16px' }} />
                        {item.label}
                      </div>
                    ))}

                    <hr style={{ margin: '8px 0', border: 'none', borderTop: '1px solid #f0f0f0' }} />

                    <div
                      style={dropdownItemStyle}
                      onClick={handleLogout}
                      onMouseEnter={(e) => handleItemHover(e, true)}
                      onMouseLeave={(e) => handleItemHover(e, false)}
                    >
                      <MDBIcon fas icon='sign-out-alt' className='me-3' style={{ color: '#666', width: '16px' }} />
                      Logout
                    </div>
                  </>
                ) : (
                  <>
                    {/* Welcome for non-logged-in users */}
                    <div style={{ 
                      padding: '16px 20px', 
                      borderBottom: '1px solid #f0f0f0',
                      background: 'linear-gradient(45deg, #ff3f6c, #ff6b9d)',
                      color: 'white',
                      borderRadius: '8px 8px 0 0'
                    }}>
                      <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>Welcome</div>
                      <div style={{ fontSize: '14px', opacity: '0.9' }}>To access account and manage orders</div>
                    </div>

                    <div style={{ padding: '16px 20px' }}>
                      <button
                        onClick={handleLogin}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        style={{
                          width: '100%',
                          padding: '10px 16px',
                          backgroundColor: '#ff3f6c',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          fontSize: '14px',
                          fontWeight: '600',
                          cursor: 'pointer',
                          transition: 'background-color 0.2s'
                        }}
                      >
                        LOGIN / SIGNUP
                      </button>
                    </div>

                    <hr style={{ margin: '0', border: 'none', borderTop: '1px solid #f0f0f0' }} />

                    {[
                      { label: 'Orders', icon: 'box', path: '/orders' },
                      { label: 'Wishlist', icon: 'heart', path: '/wishlist' },
                      { label: 'Gift Cards', icon: 'gift', path: '/gift-cards' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        style={dropdownItemStyle}
                        onClick={() => navigate(item.path)}
                        onMouseEnter={(e) => handleItemHover(e, true)}
                        onMouseLeave={(e) => handleItemHover(e, false)}
                      >
                        <MDBIcon fas icon={item.icon} className='me-3' style={{ color: '#ff3f6c', width: '16px' }} />
                        {item.label}
                      </div>
                    ))}
                  </>
                )}
              </MDBDropdownMenu>
            </MDBDropdown>

            {/* Wishlist */}
            <Link to="/wishlist" className='text-center me-3 cursor-pointer text-decoration-none' style={{ color: '#282c3f' }}>
              <MDBIcon icon='heart' style={{ fontSize: '20px', color: '#282c3f' }} />
              <div style={{ fontSize: '12px', color: '#282c3f' }}>Wishlist</div>
            </Link>

            {/* Cart */}
            <Link to="/cart" className='text-center cursor-pointer text-decoration-none' style={{ color: '#282c3f' }}>
              <div className="position-relative">
                <MDBIcon icon='shopping-bag' style={{ fontSize: '20px', color: '#282c3f' }} />
                {cartCount > 0 && (
                  <MDBBadge 
                    color='danger' 
                    className='position-absolute top-0 start-100 translate-middle rounded-pill'
                    style={{ fontSize: '10px' }}
                  >
                    {cartCount}
                  </MDBBadge>
                )}
              </div>
              <div style={{ fontSize: '12px', color: '#3f2835ff' }}>Bag</div>
            </Link>
          </div>
        </div>
      </MDBContainer>
    </MDBNavbar>
  );
}

export default Navbar;