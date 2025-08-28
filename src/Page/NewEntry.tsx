import React, { useState } from 'react';
import { FaTags ,FaSave} from "react-icons/fa";
const NewEntry: React.FC = () => {
  const [thought, setThought] = useState('')
  const [content, setContent] = useState('');
  const [feeling, setFeeling] = useState('how are you feeling?');
  const [tags, setTags] = useState<string[]>([]);
  const [inputTag, setInputTag] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  const handleSave = () => {
    // Create an entry object
    const entry = {
      thought,
      content,
      feeling,
      tags,
      timestamp: new Date().toISOString(), // Add timestamp for uniqueness
    };

    // Retrieve existing entries from localStorage or initialize as empty array
    const existingEntries = JSON.parse(localStorage.getItem('journalEntries') || '[]');
    
    // Add new entry to the array
    const updatedEntries = [...existingEntries, entry];

    // Save to localStorage
    localStorage.setItem('journalEntries', JSON.stringify(updatedEntries));

    // Clear fields after saving
    setThought('')
    setContent('');
    setFeeling('how are you feeling?');
    setTags([]);
    setInputTag('');
    console.log('Entry saved:', entry);
  };

  const handleAddTags = () => {
    if (inputTag.trim()) {
      setTags((prevTags) => [...prevTags, inputTag.trim()]);
      setInputTag(''); // Clear the input after adding
      setShowPopup(true); // Show the popup with updated tags
    }
  };

  const handleClosePopup = () => {
    setShowPopup(false); // Close the popup
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags((prevTags) => prevTags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div className="min-h-screen  flex flex-col items-center p-4 py-10">
      <button className="text-gray-600 mb-10 self-start mx-0 hover:bg-green-200 border border-gray-200 w-50 " onClick={() => window.history.back()}>
        ← Back to Journal
      </button>
      <div className="bg-white p-6  rounded-lg shadow-md w-250  max-w-full">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">New Entry</h2>
        <p className="text-gray-600 text-sm mb-4">Capture your thoughts and feelings</p>
        <input type='text'
        placeholder='what is on your mind?'
        className='w-full  p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-600'
        value={thought}
        onChange={(e)=> setThought(e.target.value)}
         />
        <textarea
          className="w-full h-32 p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-600"
          placeholder="Start writing your thoughts..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="flex space-x-2 mb-4">
          <select
            className="w-1/2 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
            value={feeling}
            onChange={(e) => setFeeling(e.target.value)}
          >
            <option value= ''>how are you feeling?</option>
            <option value="excited">😊 Excited</option>
            <option value="happy">😊 Happy</option>
            <option value="sad">😢 Sad</option>
            <option value="neutral">😐 Neutral</option>
          </select>
          <div className="w-1/2 flex items-center">
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
              placeholder="Add tags..."
              value={inputTag}
              onChange={(e) => setInputTag(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddTags()}
            />
            <button
              className="bg-gray-200 p-2 mx-4 rounded-r-lg hover:bg-gray-300 focus:outline-none"
              onClick={handleAddTags}
            >
              <span className="text-gray-600">
                <FaTags />
              </span>
            </button>
          </div>
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-200 text-gray-800 px-2 py-1 rounded-full text-sm flex items-center"
              >
                {tag}
                <button
                  className="ml-2 text-gray-500 hover:text-gray-700"
                  onClick={() => handleRemoveTag(tag)}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
        {showPopup && (
          <div className="mt-2 p-3 bg-gray-100 border border-gray-300 rounded-lg">
            <p className="text-gray-800">Tags: {tags.length ? tags.join(', ') : 'No tags entered'}</p>
            <button
              className="mt-2 bg-gray-300 text-gray-800 font-medium py-1 px-2 rounded-lg hover:bg-gray-400"
              onClick={handleClosePopup}
            >
              Close
            </button>
          </div>
        )}
        <div className="flex justify-between mt-4">
          <button
            className="bg-gradient-to-r from-orange-400 to-orange-200 text-white font-medium py-2 px-4 rounded-lg  justify-center flex items-center space-x-2 hover:bg-yellow-700"
            onClick={handleSave}
          >
            <span className="text-xl">
             < FaSave/>
            </span>
            <span>Save Entry</span>
          </button>
          <button
            className="bg-white text-gray-600 font-medium py-2 px-4 rounded-lg border border-gray-300 hover:bg-gray-50"
            onClick={() => {
              setContent('');
              setFeeling('how are you feeling?');
              setTags([]);
              setInputTag('');
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewEntry;