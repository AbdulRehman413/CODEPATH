import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Lightbulb, Target, ExternalLink } from 'lucide-react';

const faqData = [
  {
    question: "Why should I learn Data Structures and Algorithms (DSA)?",
    answer: "Learning DSA teaches you how to write efficient and optimized code. It improves your problem-solving skills, helps you write software that scales, and is heavily tested in technical interviews for software engineering roles."
  },
  {
    question: "I'm a complete beginner, where do I even start with DSA?",
    answer: "Start with the absolute basics: understand how memory works and learn Time & Space Complexity (Big O Notation). Once you grasp that, move on to simple linear structures like Arrays and Strings, then Stacks and Queues. Build a strong foundation before jumping into Trees or Graphs."
  },
  {
    question: "What is the difference between Time and Space Complexity?",
    answer: "Time Complexity refers to how long an algorithm takes to run based on the input size. Space Complexity refers to how much extra computer memory (RAM) the algorithm needs to run based on the input size."
  },
  {
    question: "How do developers measure the speed and efficiency of their code?",
    answer: "They use Big O Notation! It is a mathematical way to describe how the runtime or space requirements of an algorithm grow as the input size grows. It helps us answer the question: 'How much slower will my code run if I give it 10,000 items instead of 10 items?'"
  },
  {
    question: "Do I need to be a math genius to learn DSA?",
    answer: "Not at all. While computer science has roots in math, learning standard DSA for interviews and software development mostly requires logical thinking, pattern recognition, and practice. You only need basic algebra for most topics."
  },
  {
    question: "Which programming language is best for learning DSA?",
    answer: "The 'best' language is the one you are most comfortable with. However, Python is highly recommended for beginners because its syntax is easy to read, allowing you to focus on the algorithm logic rather than language-specific syntax rules. C++ and Java are also very popular choices."
  },
  {
    question: "I keep forgetting algorithms after learning them, how do I actually remember them?",
    answer: "Don't memorize code! Focus on understanding the core concept or the 'trick' behind the algorithm. Use visualizers (like the ones on this site!) to see how the data moves. Finally, implement it yourself from scratch and solve variations of the problem."
  },
  {
    question: "When should I choose to use an Array instead of a Linked List?",
    answer: "Use an Array when you need instant access to elements using an index and know the size in advance. Use a Linked List when you need to frequently insert or delete elements in the middle of your data, or if you don't know how much data you'll be storing."
  },
  {
    question: "Is it better to focus on learning concepts or just grinding LeetCode problems?",
    answer: "You must learn the concepts first. Grinding random problems without understanding the underlying data structures will lead to frustration. Spend time learning a topic (e.g., Binary Search), then solve 10-15 targeted problems specifically on that topic to solidify your understanding."
  },
  {
    question: "I get completely stuck on a problem. How long should I struggle before looking at the solution?",
    answer: "A good rule of thumb is 30 to 45 minutes. If you are entirely stuck without any ideas after that time, look at the solution. But don't just copy it! Read the logic, close the solution, and try to code it yourself from memory."
  },
  {
    question: "How do I transition from understanding the theory to actually writing the code?",
    answer: "Start by writing out the logic in plain English or pseudocode on a piece of paper. Once your logical steps are correct, translate them line-by-line into actual code. Breaking the problem down into smaller, manageable steps makes coding much easier."
  },
  {
    question: "Why are Trees and Graphs considered harder than Arrays or Stacks?",
    answer: "Linear structures like Arrays are easy to visualize because the data goes in a straight line. Trees and Graphs are non-linear, meaning data branches out in multiple directions. They also frequently require 'Recursion' to traverse, which is a concept that takes time for beginners to wrap their heads around."
  },
  {
    question: "How important is it to memorize standard algorithms like Merge Sort or Quick Sort?",
    answer: "You shouldn't memorize them character-by-character, but you should absolutely know their logical steps and time complexities. Knowing exactly how Merge Sort divides and conquers an array is fundamental knowledge that will help you solve many other complex problems."
  },
  {
    question: "What are the most common DSA topics asked in entry-level software engineering interviews?",
    answer: "For entry-level roles, interviews heavily focus on Arrays, Strings, Hashmaps, Two Pointers, Linked Lists, and basic Trees/Graphs. Dynamic Programming and complex Graph algorithms are usually reserved for harder or more senior interviews."
  },
  {
    question: "How do I know when I'm 'ready' for coding interviews?",
    answer: "You are never 100% 'ready', but a good benchmark is when you can comfortably solve Easy problems in 10-15 minutes and Medium problems in 30-40 minutes without looking at the solution, while clearly communicating your thought process and Big O complexity."
  }
];

const FAQItem = ({ faq, isOpen, onClick }) => {
  return (
    <div 
      className="glass-panel" 
      style={{ 
        padding: '20px 24px',
        cursor: 'pointer',
        marginBottom: '16px',
        border: isOpen ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
        boxShadow: isOpen ? '0 0 20px rgba(59, 130, 246, 0.15)' : 'none',
        transition: 'all 0.3s ease'
      }}
      onClick={onClick}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ 
          fontSize: '1.15rem', 
          fontWeight: 600, 
          color: isOpen ? 'var(--text-color)' : 'var(--text-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          margin: 0
        }}>
          <HelpCircle size={20} color={isOpen ? 'var(--primary-color)' : 'var(--text-muted)'} />
          {faq.question}
        </h3>
        <ChevronDown 
          size={20} 
          color={isOpen ? 'var(--primary-color)' : 'var(--text-muted)'} 
          style={{ 
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease'
          }} 
        />
      </div>
      
      <div style={{ 
        maxHeight: isOpen ? '500px' : '0px', 
        overflow: 'hidden', 
        transition: 'max-height 0.4s ease-in-out',
        opacity: isOpen ? 1 : 0
      }}>
        <div style={{ 
          paddingTop: '16px', 
          color: 'var(--text-muted)', 
          lineHeight: '1.6',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          marginTop: '16px'
        }}>
          {faq.answer}
        </div>
      </div>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="animate-fade-in container" style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '60px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px', marginTop: '20px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '16px', background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))', marginBottom: '20px', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
          <Lightbulb size={32} color="var(--primary-color)" />
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>Frequently Asked Questions</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto', marginBottom: '16px' }}>
          New to Data Structures and Algorithms? Start here. We've compiled the most common beginner questions to help you understand the core concepts.
        </p>
        <div style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '12px', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '650px', margin: '0 auto', textAlign: 'left', gap: '20px', flexWrap: 'wrap' }}>
          <p style={{ margin: 0, color: 'var(--text-color)', fontSize: '1.05rem', flex: '1 1 300px' }}>
            Looking for personalized mentorship? For any DSA related guidance and support, feel free to reach out!
          </p>
          <a href="https://www.linkedin.com/in/abdul-rehman510" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap', background: '#0077b5', borderColor: '#0077b5' }}>
            <ExternalLink size={18} />
            Connect with Abdul Rehman
          </a>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {faqData.map((faq, index) => (
          <FAQItem 
            key={index} 
            faq={faq} 
            isOpen={openIndex === index} 
            onClick={() => toggleFAQ(index)} 
          />
        ))}
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '40px', padding: '32px', background: 'rgba(236, 72, 153, 0.05)', borderRadius: '16px', border: '1px dashed rgba(236, 72, 153, 0.3)' }}>
        <Target size={28} color="var(--secondary-accent)" style={{ marginBottom: '12px' }} />
        <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Ready to dive deeper?</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '0' }}>Head over to the Roadmap and start tackling hands-on challenges to master these concepts.</p>
      </div>
    </div>
  );
};

export default FAQ;
