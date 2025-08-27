import Button from '@mui/material/Button';
import './Header.css';
import headerImg from '../../assets/Images/Header.jpg';   // ✅ import image

const Header = () => {
  return (
    <header 
      className="header d-flex align-items-center"
      style={{ backgroundImage: `url(${headerImg})` }}   // ✅ apply imported image
    >
      <div className="container">
        <div className="header-contents">
          <h2>Give a Loving Home to a Dog in Need </h2>
          <p>
            Every dog deserves a warm, loving home. <br />
            When you adopt, you <strong>save a life</strong> and gain a best friend. <br /> <br />
          </p>
          <Button
            variant="contained"
            sx={{
              backgroundColor: '#ff7a00',
              color: 'white',
              textTransform: 'none',
              borderRadius: 0,
              fontWeight: 500,
              '&:hover': {
                backgroundColor: '#ff7a00',
              },
            }}
          >
            adopt a pet
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
