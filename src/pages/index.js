import Head from 'next/head';

import Hero from '../components/Hero/Hero';
import Projects from '../components/Projects/Projects';
import Experience, { Education } from '../components/TimeLine/TimeLine';
import { Layout } from '../layout/Layout';

const Home = () => {
  return (
    <>
      <Head>
        <title>Rishi Gudivaka</title>
        <meta
          name="description"
          content="Rishi Gudivaka — Software Engineer at Google in New York (Google Labs Flow & Google One). Northwestern University Computer Science & Economics."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Layout>
        <Hero />
        <Experience />
        <Projects />
        <Education />
      </Layout>
    </>
  );
};

export default Home;
