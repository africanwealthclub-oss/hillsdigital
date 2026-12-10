import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import VerifyForm from '../../components/VerifyForm';

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ cert?: string }>;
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
          <p className="eyebrow">Certificate verification</p>
          <h1>Verify a certificate</h1>
          <p>
            Enter the certificate ID printed on a Hills Digital Institute certificate to check that it is genuine.
          </p>
        </section>
        <section className="section">
          <VerifyForm initialCert={params.cert ?? ''} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
