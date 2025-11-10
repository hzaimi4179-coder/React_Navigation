import ListeTaches from './ListeTaches';
import Logo from './Logo';
import LecteurAudio from './LecteurAudio';
import ListeCourses from './ListeCourses';
import Galerie from './Galerie';

function Accueil() {
  const courses = ['Pommes', 'Lait', 'Pain'];
  return (
    <div>
      <h2>Page d’accueil</h2>
      <Logo />
      <LecteurAudio />
      <ListeTaches />
      <ListeCourses items={courses} />
      <Galerie />
    </div>
  );
}

export default Accueil;