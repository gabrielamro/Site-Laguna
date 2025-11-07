import React, { useState } from 'react';
import { Logo } from './components/Logo';
import {VerticalLogo} from './components/VerticalLogo';
import { WhatsappIcon } from './components/icons/WhatsappIcon';
import { ImageSlider } from './components/ImageSlider';
import { Header } from './components/Header';

const App: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bairro, setBairro] = useState('');
  const [errors, setErrors] = useState({ name: '', phone: '', bairro: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const slides = [
    {
      src: 'https://images.unsplash.com/photo-1517298223459-246115689186?q=80&w=1974&auto=format&fit=crop',
      heading: 'Em Breve! Uma nova experiência está chegando!',
      paragraph: 'Estamos reformulando tudo para trazer a você o Laguna Bar & Food! Prepare-se para um novo conceito, um ambiente incrível, o melhor da região com cerveja e chopp sempre gelados.',
    },
    {
      src: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2157&auto=format&fit=crop',
    },
    {
      src: 'https://images.unsplash.com/photo-1621262645162-435222045645?q=80&w=1964&auto=format&fit=crop',
    },
    {
      src: 'https://images.unsplash.com/photo-1571343132347-9757048db3c6?q=80&w=1974&auto=format&fit=crop',
    },
  ];

  const validateForm = (): boolean => {
    const newErrors = { name: '', phone: '', bairro: '' };
    let isValid = true;

    if (!name.trim()) {
      newErrors.name = 'Por favor, informe seu nome.';
      isValid = false;
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (!phoneDigits) {
      newErrors.phone = 'O WhatsApp/Celular é obrigatório.';
      isValid = false;
    } else if (phoneDigits.length < 10) {
      newErrors.phone = 'Número de telefone inválido.';
      isValid = false;
    }
    if (!bairro.trim()) {
      newErrors.bairro = 'Por favor, informe seu bairro.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmissionStatus('idle');

    const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ nome: name, whatsapp: phone, bairro }),
      });

      if (response.ok) {
        setSubmissionStatus('success');
        setName('');
        setPhone('');
        setBairro('');
      } else {
        throw new Error('Falha no envio do formulário.');
      }
    } catch (error) {
      console.error(error);
      setSubmissionStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4,5})(\d{4})/, '$1-$2')
      .replace(/(-\d{4})\d+?$/, '$1');
    setPhone(value);
  };

  const whatsappNumber = "5592984929698";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Olá! Gostaria de saber mais sobre o Laguna Bar & Food.`;

  return (
    <div className="bg-gradient-animated text-white w-full">
      <Header />
      
      <section id="inicio" className="relative h-[60vh] sm:h-[70vh] w-full">
        <div className="absolute inset-0 w-full h-full">
          <ImageSlider slides={slides} />
        </div>
      </section>

      <section id="promocoes" className="py-16 sm:py-20">
        <main className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="flex justify-center md:justify-end mb-12 md:mb-0">
             <VerticalLogo className="w-64 lg:w-72 transform hover:scale-105 transition-transform duration-300" />
          </div>

          <div className="bg-black/20 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl w-full flex flex-col justify-center">
            <h3 className="text-center text-2xl sm:text-3xl font-bold uppercase mb-6 text-amber-400">
              Promoções Exclusivas Para Você!
            </h3>
            {submissionStatus === 'success' ? (
              <div className="text-center py-10">
                <h4 className="text-2xl font-bold text-green-400">Obrigado!</h4>
                <p className="text-gray-200 mt-2">Seu cadastro foi recebido. Em breve você receberá nossas novidades!</p>
              </div>
            ) : (
            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-1" noValidate>
                <div>
                  <input
                    type="text" name="name"
                    placeholder="Nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full px-4 py-3 bg-white/20 rounded-lg border-2 transition-all placeholder:text-gray-300 ${errors.name ? 'border-red-400' : 'border-transparent focus:border-amber-400'} focus:bg-white/30 focus:outline-none`}
                    aria-label="Nome"
                    required
                  />
                  {errors.name && <p className="text-red-400 text-sm text-left mt-1 px-1">{errors.name}</p>}
                </div>
                <div className="mt-3">
                  <input
                    type="tel" name="phone"
                    placeholder="(XX) XXXXX-XXXX"
                    value={phone}
                    onChange={handlePhoneChange}
                    className={`w-full px-4 py-3 bg-white/20 rounded-lg border-2 transition-all placeholder:text-gray-300 ${errors.phone ? 'border-red-400' : 'border-transparent focus:border-amber-400'} focus:bg-white/30 focus:outline-none`}
                    aria-label="WhatsApp ou Celular"
                    required
                    maxLength={15}
                  />
                  {errors.phone && <p className="text-red-400 text-sm text-left mt-1 px-1">{errors.phone}</p>}
                </div>
                <div className="mt-3">
                  <input
                    type="text" name="bairro"
                    placeholder="Você é morador de qual bairro?"
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                    className={`w-full px-4 py-3 bg-white/20 rounded-lg border-2 transition-all placeholder:text-gray-300 ${errors.bairro ? 'border-red-400' : 'border-transparent focus:border-amber-400'} focus:bg-white/30 focus:outline-none`}
                    aria-label="Bairro"
                    required
                  />
                  {errors.bairro && <p className="text-red-400 text-sm text-left mt-1 px-1">{errors.bairro}</p>}
                </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg text-lg uppercase tracking-wider transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                {isSubmitting ? 'Enviando...' : 'Quero Receber Promoções!'}
              </button>
              {submissionStatus === 'error' && <p className="text-red-400 text-sm text-center mt-2">Ocorreu um erro. Tente novamente.</p>}
            </form>
            )}

            <div className="flex items-center my-4">
              <div className="flex-grow border-t border-white/30"></div>
              <span className="mx-4 text-gray-300 text-sm">OU</span>
              <div className="flex-grow border-t border-white/30"></div>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-transparent hover:bg-green-500/20 border-2 border-green-500 text-green-400 hover:text-white font-bold py-3 px-6 rounded-lg text-lg uppercase tracking-wider transition-all duration-300 transform hover:scale-105"
            >
              <WhatsappIcon className="h-6 w-6" />
              <span>Fale Conosco</span>
            </a>
          </div>
        </main>
      </section>

      <section id="localizacao" className="py-16 sm:py-24 bg-black/20 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-wide mb-8 text-amber-400">
              Nossa Localização
            </h2>
            <p className="max-w-3xl mx-auto text-base md:text-lg text-gray-200 mb-12 leading-relaxed">
              Venha nos visitar e experimentar o melhor da região! Estamos esperando por você.
            </p>
            <div className="w-full h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127493.27664515814!2d-60.08818969758728!3d-3.0504800537269507!2m3!1f0!2f0!3f0!3m2!i1024!i728!4f13.1!3m3!1m2!1s0x926c11004378da1d%3A0xc2ba1ddc7eaab144!2sPitstop%20Bebidas!5e0!3m2!1spt-BR!2sbr!4v1756150853349!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
      </section>

      <footer id="contato" className="text-center py-12">
        <p className="text-lg font-semibold">
          Whatsapp: <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">(92) 98492-9698</a>
        </p>
      </footer>

       <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="md:hidden fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-2xl z-20 transition-transform duration-300 animate-pulse-slow">
        <WhatsappIcon className="h-8 w-8 text-white" />
      </a>
      
    </div>
  );
};

export default App;