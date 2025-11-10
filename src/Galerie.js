import image1 from './Images/img1.jpg';
import image2 from './Images/img2.jpg';
import image3 from './Images/img3.jpg';

function Galerie() {
  const images = [image1, image2, image3];

  return (
    <div style={{ display: 'flex', gap: '10px' }}>
      {images.map((img, index) => (
        <img key={index} src={img} alt={`image ${index + 1}`} width="150" />
      ))}
    </div>
  );
}

export default Galerie;
