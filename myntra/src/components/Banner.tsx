import banner1 from '../assets/banner1.jpg';
import banner from '../assets/banner.jpg';

function Banner() {
  return (
    <div>
      <img 
        src={banner1} 
        className="w-100" 
         style={{ height: 'auto', objectFit: 'contain' }}
        alt="Banner 1"
      />
      <img 
        src={banner} 
        className="w-100" 
        style={{ height: '90vh', objectFit: 'cover' }} 
        alt="Banner"
      />
    </div>
  );
}

export default Banner;
