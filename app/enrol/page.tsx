import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import EnrolForm from '../../components/EnrolForm';

export default async function EnrolPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const params = await searchParams;
  return (
    <>
      <div className="demo-banner">
        Demo preview — the courses, instructors and books shown are <b>samples</b>. Hills&apos; real content replaces them at kickoff.
      </div>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <p className="eyebrow">Enrol</p>
          <h1>Enrol in a course</h1>
          <p>Choose your course, pay with mobile money or card, and start learning in weekly modules.</p>
        </section>
        <section className="section">
          <EnrolForm initialCourseId={params.course ?? ''} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
