import SlideShell from './components/SlideShell';
import { getSlideComponent } from './slides';

export default function App() {
  return (
    <SlideShell
      renderSlide={(slide) => {
        const SlideComponent = getSlideComponent(slide.id);
        return <SlideComponent slide={slide} />;
      }}
    />
  );
}
