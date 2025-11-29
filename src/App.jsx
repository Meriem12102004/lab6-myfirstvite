import ProfileCard from './components/ProfileCard';

function App() {

  const titleStyle = {
    textAlign: 'center',
    color: 'white',
    fontSize: '48px',
    fontWeight: 'bold',
    marginTop: '30px',
    marginBottom: '40px',
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
  };

  return (
    <div>
      <h1 style={titleStyle}>My Team</h1>
      
      {/* Réutilisation du composant avec différents props */}
      <ProfileCard
        name="Adil Chekati"
        role="Senior Lecturer"
        email="adil.chekati@univ-constantine2.dz"
      />
      
      <ProfileCard
        name="Mohamed Amin Bouchehed"
        role="Frontend Engineer"
        email="aminlazir@gmail.com"
      />
    </div>
  );
}

export default App;