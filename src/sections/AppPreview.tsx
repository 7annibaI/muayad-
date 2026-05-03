import { ContainerScroll } from '../components/ui/container-scroll-animation';
import ipadImg from '../assets/ipad.jpg';

export default function AppPreview() {
  return (
    <div style={{ background: '#ffffff', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <ContainerScroll
        titleComponent={
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, color: '#111', lineHeight: 1.2 }}>
              تابع تقدّمك من{' '}
              <span style={{ color: 'var(--blue)' }}>مكان واحد</span>
            </h2>
            <p style={{ fontSize: '1rem', color: '#555', marginTop: '12px', lineHeight: 1.8 }}>
              خطتك، وجباتك، وتمارينك كلها داخل تطبيقي
            </p>
          </div>
        }
      >
        <img
          src={ipadImg}
          alt="تطبيق مؤيد"
          style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }}
        />
      </ContainerScroll>
    </div>
  );
}
