import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  const studentStats = [
    { title: 'Courses Enrolled', value: '3', icon: '📚' },
    { title: 'Lessons Completed', value: '12', icon: '✅' },
    { title: 'Quiz Score', value: '85%', icon: '🎯' },
    { title: 'Study Hours', value: '24h', icon: '⏱️' }
  ];

  const instructorStats = [
    { title: 'Courses Created', value: '5', icon: '📖' },
    { title: 'Total Students', value: '142', icon: '👥' },
    { title: 'Avg. Rating', value: '4.8', icon: '⭐' },
    { title: 'Active Quizzes', value: '8', icon: '📝' }
  ];

  const recentActivity = [
    { action: 'Completed', item: 'Linear Regression Basics', time: '2 hours ago' },
    { action: 'Started', item: 'Decision Trees Workshop', time: '1 day ago' },
    { action: 'Quiz Passed', item: 'ML Fundamentals Quiz', time: '3 days ago' },
    { action: 'Joined', item: 'Deep Learning Course', time: '1 week ago' }
  ];

  const stats = user?.role === 'instructor' ? instructorStats : studentStats;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.firstName}!
          </h1>
          <p className="text-gray-600 mt-2">
            {user?.role === 'instructor' 
              ? 'Manage your courses and track student progress'
              : 'Continue your machine learning journey'
            }
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <span className="text-2xl mr-3">{stat.icon}</span>
                <div>
                  <p className="text-gray-600 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                {user?.role === 'instructor' ? (
                  <>
                    <Link 
                      to="/courses/create"
                      className="block w-full text-left px-4 py-3 bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition-colors"
                    >
                      📝 Create New Course
                    </Link>
                    <Link 
                      to="/quizzes/create"
                      className="block w-full text-left px-4 py-3 bg-green-50 text-green-700 rounded-md hover:bg-green-100 transition-colors"
                    >
                      ❓ Create Quiz
                    </Link>
                    <Link 
                      to="/students"
                      className="block w-full text-left px-4 py-3 bg-purple-50 text-purple-700 rounded-md hover:bg-purple-100 transition-colors"
                    >
                      👥 Manage Students
                    </Link>
                    <Link 
                      to="/analytics"
                      className="block w-full text-left px-4 py-3 bg-orange-50 text-orange-700 rounded-md hover:bg-orange-100 transition-colors"
                    >
                      📊 View Analytics
                    </Link>
                  </>
                ) : (
                  <>
                    <Link 
                      to="/courses"
                      className="block w-full text-left px-4 py-3 bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition-colors"
                    >
                      📚 Browse Courses
                    </Link>
                    <Link 
                      to="/practice"
                      className="block w-full text-left px-4 py-3 bg-green-50 text-green-700 rounded-md hover:bg-green-100 transition-colors"
                    >
                      💻 Practice Lab
                    </Link>
                    <Link 
                      to="/progress"
                      className="block w-full text-left px-4 py-3 bg-purple-50 text-purple-700 rounded-md hover:bg-purple-100 transition-colors"
                    >
                      📈 View Progress
                    </Link>
                    <Link 
                      to="/certificates"
                      className="block w-full text-left px-4 py-3 bg-orange-50 text-orange-700 rounded-md hover:bg-orange-100 transition-colors"
                    >
                      🏆 Certificates
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.action === 'Completed' ? 'bg-green-500' :
                        activity.action === 'Started' ? 'bg-blue-500' :
                        activity.action === 'Quiz Passed' ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      <div>
                        <p className="text-gray-900">
                          <span className="font-medium">{activity.action}</span> {activity.item}
                        </p>
                        <p className="text-gray-500 text-sm">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <Link 
                  to="/activity"
                  className="text-blue-600 hover:text-blue-500 text-sm font-medium"
                >
                  View all activity →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Current Courses/Enrollments */}
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {user?.role === 'instructor' ? 'Your Courses' : 'Continue Learning'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Demo courses */}
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-2">Introduction to Machine Learning</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Learn the fundamentals of ML algorithms and applications.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 text-sm font-medium">85% Complete</span>
                  <Link 
                    to="/courses/intro-ml"
                    className="text-blue-600 hover:text-blue-500 text-sm font-medium"
                  >
                    Continue →
                  </Link>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-2">Data Preprocessing</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Master data cleaning and preparation techniques.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-blue-600 text-sm font-medium">60% Complete</span>
                  <Link 
                    to="/courses/data-prep"
                    className="text-blue-600 hover:text-blue-500 text-sm font-medium"
                  >
                    Continue →
                  </Link>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-2">Neural Networks</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Deep dive into neural network architectures.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm font-medium">Not Started</span>
                  <Link 
                    to="/courses/neural-nets"
                    className="text-blue-600 hover:text-blue-500 text-sm font-medium"
                  >
                    Start →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
