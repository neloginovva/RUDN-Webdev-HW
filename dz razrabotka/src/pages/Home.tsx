import { Header } from '.././components/Header';
import { ProductList } from '.././components/ProductList';
import { Gallery } from '.././components/Gallery';
import { Footer } from '.././components/Footer';

export const Home = () => {
  return (
    <>
      <Header />
      <ProductList />
      <Gallery />
      <Footer />
    </>
  );
};