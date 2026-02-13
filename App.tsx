import React from 'react';
import { MessageCircle, MapPin, Clock, Star, Globe, Instagram, Mail } from 'lucide-react';
import Button from './components/Button';
import Section from './components/Section';
import Accordion from './components/Accordion';
import { FaqItem } from './types';

// Constants for content
const PHONE_NUMBER = "12038029468";
const WHATSAPP_URL = `https://wa.me/${PHONE_NUMBER}`;
const WEBSITE_URL = "https://lbspaesthetics.com/";
const MAP_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2992.835467468641!2d-73.44976762391668!3d41.40019297129845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e7d8442e22a559%3A0xc3f8c87455d38c1a!2s10%20Stratton%20Pl%2C%20Danbury%2C%20CT%2006810%2C%20USA!5e0!3m2!1sen!2sbr!4v1714934823123!5m2!1sen!2sbr";
const REVIEW_URL = "https://share.google/vn6WqzN75sOibcvnd";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Tenho medo de ficar artificial ou com aparência "esticada". O resultado é natural?',
    answer: 'O Método Lifting LB não altera traços nem cria aspecto artificial. O objetivo é estimular o colágeno da própria pele para recuperar firmeza e sustentação de forma progressiva e natural, respeitando a estrutura facial de cada paciente.'
  },
  {
    question: 'Já fiz outros tratamentos e não vi resultado. Por que esse seria diferente?',
    answer: 'Muitos tratamentos atuam superficialmente. O Método Lifting LB trabalha em camadas estruturais mais profundas da pele, estimulando colágeno onde realmente há perda de sustentação. Além disso, cada plano é personalizado, sem protocolos padronizados.'
  },
  {
    question: 'Tenho mais de 45 ou 50 anos. Ainda vale a pena fazer?',
    answer: 'Sim. A resposta ao estímulo de colágeno varia conforme o grau de flacidez, mas mulheres acima dos 45 ou 50 anos podem obter melhora significativa na firmeza e definição. A avaliação individual determina o melhor plano para cada caso.'
  },
  {
    question: 'O tratamento dói ou exige tempo de recuperação?',
    answer: 'O procedimento é minimamente invasivo. Pode haver sensação de aquecimento ou leve formigamento durante a aplicação, mas não exige afastamento das atividades. A rotina pode ser retomada normalmente no mesmo dia.'
  }
];

const SERVICES = [
  { title: "Limpeza de Pele", description: "Higienização profunda para remoção de impurezas, células mortas e oleosidade, devolvendo o viço e a luminosidade natural da pele." },
  { title: "Depilação com IPL", description: "Tecnologia de Luz Intensa Pulsada para remoção progressiva dos pelos, proporcionando uma pele lisa e livre de irritações." },
  { title: "Lifting Corporal", description: "Tratamento focado na flacidez corporal, devolvendo a firmeza e melhorando o contorno através do estímulo de colágeno." },
  { title: "Método DAP", description: "Técnica exclusiva combinando drenagem, cápsula nutracêutica e manta térmica para desintoxicação e redução de edema." },
  { title: "Massagem Relaxante", description: "Técnicas manuais suaves que promovem o alívio do estresse, relaxamento muscular e bem-estar profundo." },
  { title: "SKIN Booster Facial", description: "Hidratação injetável profunda que melhora a elasticidade, estrutura e firmeza da pele, suavizando linhas finas." },
];

const METHOD_STEPS = [
  { id: 1, title: "Avaliação Estrutural 360°", desc: "Análise detalhada da anatomia e necessidades da sua pele." },
  { id: 2, title: "Estímulo Inteligente Multicamadas", desc: "Uso estratégico do Ultraformer MPT para atingir camadas profundas." },
  { id: 3, title: "Plano Personalizado", desc: "Protocolo único desenhado para a sua sustentação facial." },
];

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center w-full max-w-[100vw] overflow-x-hidden relative">
      
      {/* 🚨 HERO SECTION - MANDATORY */}
      {/* Removed fixed height constraints. Using natural image aspect ratio to ensure full image visibility. */}
      <section className="relative w-full">
        <div className="relative w-full">
          <img 
            src="https://lbspaesthetics.com/wp-content/uploads/2026/02/Link-Bio-LB-SPA-Lorrana-Baborsa.jpg" 
            alt="Lorrana Barbosa - LB SPA Advanced Aesthetic" 
            className="w-full h-auto block"
            style={{ aspectRatio: '1080/1920' }}
          />
          {/* Overlay Beige #CFC6B8 10% Opacity */}
          <div className="absolute inset-0 bg-[#CFC6B8] opacity-10"></div>
          {/* Gradient for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-lb-bg via-transparent to-transparent opacity-90"></div>
          
          {/* Text Content Overlay */}
          <div className="absolute bottom-0 left-0 right-0 w-full px-6 pb-16 md:pb-24 text-center z-10">
            <h1 className="font-serif text-4xl md:text-6xl text-lb-text mb-2 tracking-wide font-medium drop-shadow-sm">
              Lorrana Barbosa
            </h1>
            <p className="font-sans text-lb-text/90 text-sm md:text-lg tracking-wider uppercase mb-1">
              Especialista em Estética Facial
            </p>
            <div className="h-[1px] w-12 bg-lb-btn mx-auto my-3"></div>
            <p className="font-serif italic text-lb-text text-lg md:text-xl">
              Método Lifting LB
            </p>
          </div>
        </div>
      </section>

      {/* HERO TEXT & CTA */}
      <Section className="-mt-8 z-20 rounded-t-[2.5rem] shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.1)] relative bg-lb-light" bgColor="bg-lb-light">
        <div className="text-center space-y-6">
          <p className="font-serif text-xl md:text-2xl text-lb-text leading-relaxed">
            "Sua pele firme e renovada: recupere o contorno facial e a autoestima com o estímulo estratégico de colágeno."
          </p>
          
          <div className="pt-4">
            <Button href={WHATSAPP_URL} fullWidth className="max-w-md mx-auto text-lg shadow-xl" icon={<MessageCircle />}>
              Fale Comigo no WhatsApp
            </Button>
          </div>
        </div>
      </Section>

      {/* SOBRE MIM */}
      <Section bgColor="bg-lb-bg">
        <div className="space-y-6 text-center md:text-left md:flex md:gap-12 md:items-center">
          <div className="md:w-full space-y-6">
            <h2 className="font-serif text-3xl text-lb-text mb-6 inline-block border-b border-lb-btn pb-2">
              Sobre Mim
            </h2>
            <p className="text-lb-text/90 leading-relaxed font-sans">
              Sou <strong>Lorrana Barbosa</strong> formada em Estética e Cosmética pela UNISA, com mestrado em Medicina Estética pela Esneca. Atuo há mais de 10 anos na área e sou proprietária do LB SPA Advanced Aesthetic, em Danbury, Connecticut.
            </p>
            <p className="text-lb-text/90 leading-relaxed font-sans">
              Atendo mulheres brasileiras entre 25 e 60 anos que enfrentam flacidez pós-emagrecimento ou perda natural de colágeno.
            </p>
            <div className="bg-lb-light/50 p-6 rounded-xl border-l-4 border-lb-btn">
              <p className="font-serif italic text-lb-dark text-lg">
                "Meu diferencial está no atendimento totalmente personalizado, sem protocolos padronizados."
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* MÉTODO LIFTING LB */}
      <Section bgColor="bg-lb-light">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl text-lb-text mb-4">Método Lifting LB</h2>
          <p className="text-lb-text/80 max-w-xl mx-auto">
            Protocolo exclusivo de redefinição facial e estímulo profundo de colágeno sem cirurgia.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {METHOD_STEPS.map((step) => (
            <div key={step.id} className="bg-white/40 p-8 rounded-2xl border border-white/60 text-center hover:bg-white/60 transition-colors duration-300">
              <div className="w-12 h-12 bg-lb-btn text-white rounded-full flex items-center justify-center font-serif text-xl mx-auto mb-4 shadow-lg">
                {step.id}
              </div>
              <h3 className="font-serif text-lg font-bold text-lb-text mb-3">{step.title}</h3>
              <p className="text-sm text-lb-text/80">{step.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* SERVIÇOS */}
      <Section bgColor="bg-lb-bg">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl text-lb-text mb-4">Serviços LB SPA</h2>
          <p className="text-lb-text/90 max-w-2xl mx-auto">
            No LB SPA, fugimos dos protocolos prontos. Unimos tecnologia avançada e mais de 10 anos de experiência para criar tratamentos personalizados.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="bg-[#D8D0C5] p-6 rounded-xl border border-lb-detail/20 flex flex-col justify-center">
              <h3 className="font-serif font-semibold text-lg text-lb-text mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-lb-dark"></span>
                {service.title}
              </h3>
              <p className="text-sm text-lb-text/80 pl-4 border-l border-lb-detail/30">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ANTES E DEPOIS */}
      <Section bgColor="bg-lb-light">
        <h2 className="font-serif text-3xl text-lb-text mb-10 text-center">Resultados Reais</h2>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="group relative overflow-hidden rounded-2xl shadow-lg border border-lb-divider">
            <img 
              src="https://lbspaesthetics.com/wp-content/uploads/2026/02/Antes-e-depois-protocolo-lifiting-FACIAL.jpg" 
              alt="Antes e Depois Protocolo Lifting Facial" 
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-lb-text/80 text-white text-center py-2 text-xs uppercase tracking-widest backdrop-blur-sm">
              Protocolo Lifting Facial
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-2xl shadow-lg border border-lb-divider">
            <img 
              src="https://lbspaesthetics.com/wp-content/uploads/2026/02/resultado-ultraformer-lb-spa.jpg" 
              alt="Resultado Ultraformer LB SPA" 
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-lb-text/80 text-white text-center py-2 text-xs uppercase tracking-widest backdrop-blur-sm">
              Resultado Ultraformer
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section bgColor="bg-lb-bg">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl text-lb-text">Dúvidas Frequentes</h2>
          <p className="text-lb-dark italic mt-2">Método Lifting LB</p>
        </div>
        <Accordion items={FAQ_ITEMS} />
      </Section>

      {/* HORÁRIOS */}
      <Section bgColor="bg-lb-light" className="text-center">
        <div className="inline-block bg-white/50 px-8 py-8 rounded-2xl border border-lb-divider shadow-sm">
          <div className="flex justify-center mb-4 text-lb-btn">
            <Clock size={32} strokeWidth={1.5} />
          </div>
          <h3 className="font-serif text-xl font-bold text-lb-text mb-6">Horário de Atendimento</h3>
          <div className="space-y-3 text-lb-text font-sans">
            <div className="flex justify-between items-center w-full min-w-[250px] border-b border-lb-divider/50 pb-2">
              <span className="text-lb-dark font-medium">Seg - Sex</span>
              <span>8:00am - 6:00pm</span>
            </div>
            <div className="flex justify-between items-center w-full min-w-[250px] border-b border-lb-divider/50 pb-2">
              <span className="text-lb-dark font-medium">Sábado</span>
              <span>8:00am - 6:00pm</span>
            </div>
            <div className="flex justify-between items-center w-full min-w-[250px] pt-1">
              <span className="text-lb-dark font-medium">Domingo</span>
              <span className="text-red-400 font-medium">Fechado</span>
            </div>
          </div>
        </div>
      </Section>

      {/* BOTÕES FINAIS & MAPA */}
      <Section bgColor="bg-lb-bg" className="pb-12">
        <div className="flex flex-col gap-4 max-w-md mx-auto mb-12">
          {/* Custom WhatsApp Button Style: #25D366 bg, #2F2F2F text */}
          <Button 
            href={WHATSAPP_URL} 
            fullWidth 
            icon={<MessageCircle />}
            className="bg-[#25D366] hover:bg-[#1da851] text-[#2F2F2F]"
          >
            Fale Comigo
          </Button>
          <Button href={WEBSITE_URL} variant="secondary" fullWidth icon={<Globe />}>
            Visite Nosso Site
          </Button>
          <Button href={REVIEW_URL} variant="outline" fullWidth icon={<Star />}>
            Reviews Google
          </Button>
        </div>

        <div className="w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-lg border-2 border-white/50 h-[300px]">
          <iframe 
            src={MAP_URL}
            width="100%" 
            height="100%" 
            style={{border:0}} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="LB SPA Location"
          ></iframe>
        </div>
        <div className="text-center mt-4 flex items-center justify-center gap-2 text-lb-text/80">
          <MapPin size={18} />
          <span>10 Stratton Pl, Danbury, CT 06810</span>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="w-full bg-lb-btn text-[#E9E4DC] py-12 px-6 text-center">
        <h2 className="font-serif text-2xl mb-2">LB SPA</h2>
        <p className="text-sm tracking-widest uppercase opacity-80 mb-6">Advanced Aesthetic</p>
        <div className="w-12 h-[1px] bg-[#E9E4DC] mx-auto mb-6 opacity-30"></div>
        <p className="text-sm opacity-70">
          10 Stratton Pl, Danbury, CT 06810<br/>
          Danbury, Connecticut – USA
        </p>
        <p className="text-xs opacity-40 mt-8 font-sans">
          © {new Date().getFullYear()} Lorrana Barbosa. Todos os direitos reservados.
        </p>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20b858] transition-all duration-300 hover:scale-110 group flex items-center justify-center"
        aria-label="Fale conosco no WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-white opacity-20 animate-ping"></span>
        <MessageCircle size={32} fill="white" className="relative z-10" />
      </a>
    </div>
  );
}

export default App;