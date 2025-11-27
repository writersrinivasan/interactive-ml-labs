import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  enrolled: number;
  rating: number;
  tags: string[];
}

const CoursesPage: React.FC = () => {
  const { user } = useAuth();
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Demo courses data
  const courses: Course[] = [
    {
      id: 'intro-ml',
      title: 'Introduction to Machine Learning',
      description: 'Learn the fundamentals of machine learning, including supervised and unsupervised learning algorithms.',
      instructor: 'Dr. Sarah Johnson',
      duration: '8 weeks',
      level: 'Beginner',
      enrolled: 1250,
      rating: 4.8,
      tags: ['Python', 'Scikit-learn', 'Fundamentals']
    },
    {
      id: 'data-preprocessing',
      title: 'Data Preprocessing Mastery',
      description: 'Master the art of cleaning, transforming, and preparing data for machine learning models.',
      instructor: 'Prof. Michael Chen',
      duration: '6 weeks',
      level: 'Intermediate',
      enrolled: 890,
      rating: 4.6,
      tags: ['Pandas', 'Data Cleaning', 'Feature Engineering']
    },
    {
      id: 'deep-learning',
      title: 'Deep Learning with Neural Networks',
      description: 'Dive deep into neural networks, CNNs, RNNs, and modern deep learning architectures.',
      instructor: 'Dr. Emily Rodriguez',
      duration: '12 weeks',
      level: 'Advanced',
      enrolled: 675,
      rating: 4.9,
      tags: ['TensorFlow', 'Keras', 'Neural Networks']
    },
    {
      id: 'nlp-basics',
      title: 'Natural Language Processing Fundamentals',
      description: 'Learn to process and analyze text data using NLP techniques and tools.',
      instructor: 'Dr. Alex Kumar',
      duration: '10 weeks',
      level: 'Intermediate',
      enrolled: 520,
      rating: 4.7,
      tags: ['NLTK', 'SpaCy', 'Text Analysis']
    },
    {
      id: 'computer-vision',
      title: 'Computer Vision Applications',
      description: 'Build image recognition and computer vision applications using modern ML techniques.',
      instructor: 'Prof. Lisa Wang',
      duration: '9 weeks',
      level: 'Advanced',
      enrolled: 445,
      rating: 4.8,
      tags: ['OpenCV', 'Image Processing', 'CNNs']
    },
    {
      id: 'ml-deployment',
      title: 'ML Model Deployment',
      description: 'Learn to deploy machine learning models in production environments.',
      instructor: 'Dr. James Miller',
      duration: '7 weeks',
      level: 'Intermediate',
      enrolled: 380,
      rating: 4.5,
      tags: ['Docker', 'Flask', 'AWS']
    }
  ];

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = courses.filter(course => {
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesLevel && matchesSearch;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {user?.role === 'instructor' ? 'Manage Courses' : 'Explore Courses'}
          </h1>
          <p className="text-gray-600">
            {user?.role === 'instructor' 
              ? 'Create and manage your machine learning courses'
              : 'Discover and enroll in interactive machine learning courses'
            }
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                Search Courses
              </label>
              <input
                type="text"
                id="search"
                placeholder="Search by title, description, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-2">
                Level
              </label>
              <select
                id="level"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {levels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>

            {user?.role === 'instructor' && (
              <div className="flex items-end">
                <Link
                  to="/courses/create"
                  className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
                >
                  Create Course
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => (
            <div key={course.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getLevelColor(course.level)}`}>
                    {course.level}
                  </span>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm text-gray-600">{course.rating}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {course.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>
                
                <div className="text-sm text-gray-500 mb-4">
                  <p>Instructor: {course.instructor}</p>
                  <p>Duration: {course.duration}</p>
                  <p>{course.enrolled.toLocaleString()} students enrolled</p>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {course.tags.map(tag => (
                    <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <Link
                    to={`/courses/${course.id}`}
                    className="flex-1 bg-blue-600 text-white text-center py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
                  >
                    {user?.role === 'instructor' ? 'Manage' : 'View Course'}
                  </Link>
                  {user?.role !== 'instructor' && (
                    <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors">
                      Enroll
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your search criteria or browse all courses.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedLevel('All');
              }}
              className="text-blue-600 hover:text-blue-500 font-medium"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;
