import { cn } from '@/lib/utils';
import researchAI from '@/assets/research-ai-hardware.jpg';
import research3D from '@/assets/research-3d-integration.jpg';
import researchBio from '@/assets/research-bio-electronics.jpg';

export const researchTopics = [
  {
    id: 'ai-hardware',
    title: 'AI Hardware',
    subtitle: 'Next-generation Computing Architectures',
    image: researchAI,
    description: `Our AI hardware research focuses on developing specialized computing architectures that efficiently execute artificial intelligence and machine learning workloads. We develop novel functional devices and neuro-inspired dynamics to realize device-to-system innovations that overcome the von Neumann bottleneck.`,
    keyAreas: [
      'Neuromorphic & Emerging Devices',
      'Hardware-driven In-memory & In-sensor computing',
      'Physical Implementation of Low-power AI Hardware'
    ],
  },
  {
    id: '3d-integration',
    title: '3D Integration',
    subtitle: 'Advanced Vertical Integration Technologies',
    image: research3D,
    description: `We focus on the monolithic integration of functional layers to realize high-density 3D nanosystems. Our research aims to synthesize multi-functional layers sequentially while maintaining stable layer boundaries, overcoming the thermal and structural challenges of conventional 3D integration.`,
    keyAreas: [
      'Monolithic 3D (M3D) Integration',
      'Sequential Functional Layer Synthesis & Stacking',
      'Interfacial connectivity optimization',
      'Non-destructive multi-layer processing',
    ],
  },
  {
    id: 'bio-electronics',
    title: 'Bio-inspired Electronics',
    subtitle: 'Neuromorphic Computing & Synaptic Devices',
    image: researchBio,
    description: `Our bio-inspired electronics research creates neuromorphic devices and synaptic circuits that mimic biological neural networks. We develop memristive devices, spiking neural networks, and bio-compatible electronic interfaces for next-generation computing and biomedical applications.`,
    keyAreas: [
      'Memristive synaptic devices',
      'Spiking neural networks',
      'Brain-inspired computing',
      'Bioelectronic interfaces',
    ],
  },
];

// 세 연구 주제를 한 페이지에 세로로 보여줍니다. (이미지 위치는 좌/우 번갈아)
export const TopicContent = () => {
  return (
    <>
      {researchTopics.map((topic, index) => (
        <section
          key={topic.id}
          id={topic.id}
          className={cn(
            'section-padding bg-background scroll-mt-36',
            index > 0 && 'border-t border-border'
          )}
        >
          <div className="section-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start animate-fade-in">
              {/* Image with drop shadow */}
              <div
                className={cn(
                  'w-full max-w-2xl overflow-hidden bg-secondary research-image-shadow',
                  index % 2 === 0 ? 'lg:ml-auto lg:mr-5' : 'lg:order-2 lg:ml-5'
                )}
              >
                <img
                  src={topic.image}
                  alt={topic.title}
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Content */}
              <div className={cn(index % 2 === 1 && 'lg:order-1')}>
                <h2 className="text-3xl font-semibold tracking-tight mb-2">
                  {topic.title}
                </h2>
                <p className="text-accent mb-6">{topic.subtitle}</p>

                <p className="text-muted-foreground leading-relaxed mb-8">
                  {topic.description}
                </p>

                <h3 className="text-lg font-semibold mb-4 mt-12">Key Research Areas</h3>
                <ul className="space-y-3">
                  {topic.keyAreas.map((area, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
};
