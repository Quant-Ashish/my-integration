import './home.scss';
import useLogic from './Logic';

const Home = () => {
  const { pageJson } = useLogic();
  console.log('🚀 ~ Home ~ pageJson:', pageJson);
  return (
    <div className="d-flex flexGrow justify-content-center align-items-center homeContainer">
      Q-Integration
    </div>
  );
};

export default Home;
