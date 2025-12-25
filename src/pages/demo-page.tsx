import React from 'react';
import RAGChatbot from '@site/src/components/RAGChatbot';
import PersonalizationPanel from '@site/src/components/PersonalizationPanel';

// This component would be used in a Docusaurus page
const TextbookPageWithFeatures: React.FC = () => {
  return (
    <div>
      <h1>Chapter 1: Introduction to Physical AI</h1>
      <p>
        Physical AI represents a convergence of artificial intelligence and physical systems. 
        Unlike traditional AI that operates primarily in digital spaces, Physical AI concerns 
        itself with intelligent systems that interact with the physical world in meaningful ways. 
        This includes robots that navigate complex environments, systems that manipulate objects, 
        and AI that understands the physics of real-world interactions.
      </p>

      <h2>Key Characteristics</h2>
      <ul>
        <li><strong>Embodiment</strong>: Physical AI systems have a physical form that interacts with the environment</li>
        <li><strong>Real-time Processing</strong>: They must respond to physical changes in real-time</li>
        <li><strong>Uncertainty Management</strong>: They operate in environments with inherent uncertainty</li>
        <li><strong>Multi-modal Perception</strong>: They integrate information from various sensors</li>
        <li><strong>Physics Understanding</strong>: They incorporate knowledge of physical laws</li>
      </ul>

      <h2>Try it yourself</h2>
      <p>Ask our AI assistant about any concept in this chapter:</p>
      
      {/* RAG Chatbot Component */}
      <RAGChatbot />
      
      <h2>Personalize Your Learning Experience</h2>
      <p>Adjust settings to optimize your learning experience:</p>
      
      {/* Personalization Panel Component */}
      <PersonalizationPanel />
    </div>
  );
};

export default TextbookPageWithFeatures;