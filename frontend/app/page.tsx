import Header from '@/components/Header/Header';
import Collection from '@/components/Collection/Collection';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section>
          <div className="container">
            <Collection />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

// todo
//  fsd
//  favicon
//  pages
//  readme
