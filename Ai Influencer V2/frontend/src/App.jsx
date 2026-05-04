import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Video, Upload, Sparkles, User, RefreshCw, CheckCircle2, Coins } from 'lucide-react';

function App() {
  const [prompt, setPrompt] = useState('');
  const [outputType, setOutputType] = useState('photo');
  const [productImage, setProductImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [centerpieceImage, setCenterpieceImage] = useState('/nova-reference.png');
  const [credits, setCredits] = useState(100);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProductImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleGenerate = async () => {
    if (!prompt || credits <= 0) return;
    
    setIsGenerating(true);
    setResult(null);
    setCredits(prev => prev - 1);

    const formData = new FormData();
    formData.append('prompt', prompt);
    if (productImage) {
      formData.append('image', productImage);
    }
    
    // In local development we would point to http://localhost:8080/api/...
    // But since they are served together, we can use relative path or full domain
    const endpoint = outputType === 'photo' ? '/api/generate-photo' : '/api/generate-video';
    
    try {
      // Mocking the API call for demonstration since we don't have the real Vertex API running yet
      // In production, you would uncomment this fetch
      /*
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if(data.success) {
        setResult({ type: data.type, url: data.url });
      }
      */
      
      // MOCK RESPONSE
      await new Promise(resolve => setTimeout(resolve, outputType === 'photo' ? 2500 : 4000));
      
      setResult({
        type: outputType,
        url: outputType === 'photo' 
          ? 'https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=1974&auto=format&fit=crop'
          : 'https://www.w3schools.com/html/mov_bbb.mp4'
      });

    } catch (error) {
      console.error("Error generating:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const setAsNewCenterpiece = () => {
    if (result && result.type === 'photo') {
      setCenterpieceImage(result.url);
      setResult(null);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col md:flex-row">
      <div className="starfield"></div>
      
      {/* Top Navigation / Credits */}
      <div className="absolute top-6 right-8 z-50 glass-panel px-4 py-2 rounded-full flex items-center border border-gold-custom/30 shadow-lg">
        <Coins className="text-gold-custom w-5 h-5 mr-2" />
        <span className="text-white font-medium mr-2">{credits}</span>
        <span className="text-gold-custom/80 text-xs font-bold uppercase tracking-wider bg-gold-custom/10 px-2 py-0.5 rounded-md">Free</span>
      </div>

      {/* Left side: Centerpiece & Result */}
      <div className="w-full md:w-1/2 min-h-[50vh] md:min-h-screen flex flex-col items-center justify-center p-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute top-8 left-8"
        >
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-2">
            AGUILA <span className="text-gold-custom text-glow">MAY</span>
          </h1>
          <p className="text-sm md:text-base text-gray-400 tracking-widest uppercase">
            AI Influencer Studio
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="centerpiece"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
              className="relative w-64 h-64 md:w-96 md:h-96 mt-16 md:mt-0"
            >
              <div className="absolute inset-0 bg-gold-custom/20 rounded-full blur-3xl animate-pulse-slow"></div>
              <img 
                src={centerpieceImage} 
                alt="Aguila May Reference" 
                className="w-full h-full object-cover rounded-3xl glass-panel animate-float border-2 border-gold-custom/30 shadow-[0_0_50px_rgba(212,175,55,0.2)]"
              />
              <div className="absolute -bottom-4 -right-4 bg-gold-custom text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center shadow-lg">
                <User size={14} className="mr-1" /> Centerpiece Model
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full max-w-lg mt-16 md:mt-0 flex flex-col items-center"
            >
              <div className="glass-panel p-2 rounded-2xl w-full">
                {result.type === 'photo' ? (
                  <img src={result.url} alt="Generated output" className="w-full rounded-xl" />
                ) : (
                  <video src={result.url} autoPlay loop muted controls className="w-full rounded-xl" />
                )}
              </div>
              
              <div className="mt-6 flex space-x-4">
                {result.type === 'photo' && (
                  <button 
                    onClick={setAsNewCenterpiece}
                    className="flex items-center px-4 py-2 bg-gold-custom/20 text-gold-custom border border-gold-custom/50 rounded-lg hover:bg-gold-custom hover:text-black transition-all duration-300 font-medium"
                  >
                    <User size={18} className="mr-2" /> Use as Centerpiece
                  </button>
                )}
                <button 
                  onClick={() => setResult(null)}
                  className="flex items-center px-4 py-2 glass-panel text-white hover:bg-white/10 transition-all duration-300 rounded-lg"
                >
                  <RefreshCw size={18} className="mr-2" /> Generate Another
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right side: Studio Controls */}
      <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-panel rounded-3xl p-8 w-full max-w-xl mx-auto shadow-2xl relative overflow-hidden"
        >
          {/* Decorative accents */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-custom/10 rounded-bl-full"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gold-custom/10 rounded-tr-full"></div>

          <h2 className="text-2xl font-semibold mb-6 flex items-center">
            <Sparkles className="text-gold-custom mr-3" />
            Studio Configuration
          </h2>

          {/* Type Selection */}
          <div className="flex bg-black/40 rounded-xl p-1 mb-8 border border-white/10">
            <button
              onClick={() => setOutputType('photo')}
              className={`flex-1 flex items-center justify-center py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                outputType === 'photo' ? 'bg-gold-custom text-black shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Camera size={18} className="mr-2" /> Photo (Nano Banana Pro 2)
            </button>
            <button
              onClick={() => setOutputType('video')}
              className={`flex-1 flex items-center justify-center py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                outputType === 'video' ? 'bg-gold-custom text-black shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Video size={18} className="mr-2" /> Video (Veo)
            </button>
          </div>

          {/* Product Image Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Product Image (Optional)</label>
            <div className="relative group">
              <input
                type="file"
                id="product-upload"
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
              <label 
                htmlFor="product-upload"
                className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gold-custom/30 rounded-xl bg-black/20 hover:bg-black/40 transition-all cursor-pointer overflow-hidden group-hover:border-gold-custom/60"
              >
                {previewUrl ? (
                  <div className="relative w-full h-full">
                    <img src={previewUrl} alt="Preview" className="w-full h-full object-cover opacity-60" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                      <CheckCircle2 className="text-gold-custom w-8 h-8" />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-gray-400">
                    <Upload className="w-8 h-8 mb-2 text-gold-custom/70 group-hover:text-gold-custom transition-colors" />
                    <span className="text-sm">Click to upload product</span>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Prompt Input */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-300 mb-2">Creative Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what Aguila May should be doing with the product..."
              className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-gold-custom/50 focus:ring-1 focus:ring-gold-custom/50 transition-all resize-none"
            ></textarea>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!prompt || isGenerating}
            className={`w-full py-4 rounded-xl font-bold text-lg tracking-wide transition-all duration-500 flex items-center justify-center ${
              !prompt || isGenerating 
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                : 'bg-gold-custom text-black hover:bg-yellow-400 shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)]'
            }`}
          >
            {isGenerating ? (
              <>
                <RefreshCw className="animate-spin mr-3" /> Processing via {outputType === 'photo' ? 'Nano Banana Pro 2' : 'Veo'}...
              </>
            ) : (
              <>
                Initialize Generation
              </>
            )}
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default App;
