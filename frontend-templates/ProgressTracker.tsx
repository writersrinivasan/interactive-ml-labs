// ProgressTracker.tsx - Course Progress Component Template
import React, { useState, useEffect } from 'react';

interface ModuleProgress {
  moduleId: string;
  title: string;
  status: 'completed' | 'current' | 'locked';
  completedLessons: string[];
  totalLessons: number;
  quizScore?: number;
  timeSpent: number;
}

interface ProgressData {
  courseId: string;
  courseTitle: string;
  overallProgress: number;
  enrollmentDate: string;
  estimatedCompletion: string;
  modules: ModuleProgress[];
  totalTimeSpent: number;
  certificateEarned: boolean;
}

interface ProgressTrackerProps {
  courseId: string;
  userId: string;
  showDetailed?: boolean;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  courseId,
  userId,
  showDetailed = true
}) => {
  const [progress, setProgress] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
  }, [courseId, userId]);

  const fetchProgress = async () => {
    try {
      const response = await fetch(`/api/progress/${userId}/${courseId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setProgress(data.data);
    } catch (error) {
      console.error('Failed to fetch progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'current': return 'text-blue-600 bg-blue-100';
      case 'locked': return 'text-gray-400 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return '✓';
      case 'current': return '▶';
      case 'locked': return '🔒';
      default: return '○';
    }
  };

  if (loading) {
    return (
      <div className="progress-tracker animate-pulse">
        <div className="h-8 bg-gray-200 rounded mb-4"></div>
        <div className="h-4 bg-gray-200 rounded mb-6"></div>
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-16 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!progress) {
    return (
      <div className="progress-tracker text-center py-8">
        <p className="text-gray-500">No progress data available</p>
      </div>
    );
  }

  return (
    <div className="progress-tracker bg-white rounded-lg shadow-lg p-6">
      {/* Course Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {progress.courseTitle}
        </h2>
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Enrolled: {new Date(progress.enrollmentDate).toLocaleDateString()}</span>
          <span>Time spent: {formatTime(progress.totalTimeSpent)}</span>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-lg font-semibold">Overall Progress</span>
          <span className="text-2xl font-bold text-blue-600">
            {progress.overallProgress}%
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
          <div 
            className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progress.overallProgress}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between text-xs text-gray-500">
          <span>Started</span>
          {progress.overallProgress === 100 ? (
            <span className="text-green-600 font-semibold">Completed! 🎉</span>
          ) : (
            <span>Est. completion: {new Date(progress.estimatedCompletion).toLocaleDateString()}</span>
          )}
        </div>
      </div>

      {/* Certificate Badge */}
      {progress.certificateEarned && (
        <div className="mb-6 p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg">
          <div className="flex items-center">
            <span className="text-2xl mr-3">🏆</span>
            <div>
              <h3 className="font-semibold text-yellow-800">Certificate Earned!</h3>
              <p className="text-sm text-yellow-700">Congratulations on completing this course</p>
            </div>
          </div>
        </div>
      )}

      {/* Module Progress */}
      {showDetailed && (
        <div>
          <h3 className="text-xl font-semibold mb-4">Module Progress</h3>
          
          <div className="space-y-4">
            {progress.modules.map((module, index) => (
              <div 
                key={module.moduleId}
                className="border rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <span 
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${getStatusColor(module.status)}`}
                    >
                      {getStatusIcon(module.status)}
                    </span>
                    
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800 mb-1">
                        Module {index + 1}: {module.title}
                      </h4>
                      
                      {/* Lesson Progress */}
                      <div className="mb-2">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>
                            Lessons: {module.completedLessons.length}/{module.totalLessons}
                          </span>
                          <span>{formatTime(module.timeSpent)}</span>
                        </div>
                        
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-300 ${
                              module.status === 'completed' 
                                ? 'bg-green-500' 
                                : module.status === 'current'
                                ? 'bg-blue-500'
                                : 'bg-gray-300'
                            }`}
                            style={{ 
                              width: `${(module.completedLessons.length / module.totalLessons) * 100}%` 
                            }}
                          ></div>
                        </div>
                      </div>

                      {/* Quiz Score */}
                      {module.quizScore !== undefined && (
                        <div className="flex items-center space-x-2 text-sm">
                          <span className="text-gray-600">Quiz Score:</span>
                          <span className={`font-semibold ${
                            module.quizScore >= 80 ? 'text-green-600' : 
                            module.quizScore >= 60 ? 'text-yellow-600' : 
                            'text-red-600'
                          }`}>
                            {module.quizScore}%
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="mt-8 pt-6 border-t">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">
              {progress.modules.filter(m => m.status === 'completed').length}
            </div>
            <div className="text-sm text-gray-600">Modules Completed</div>
          </div>
          
          <div>
            <div className="text-2xl font-bold text-green-600">
              {progress.modules.reduce((acc, m) => acc + m.completedLessons.length, 0)}
            </div>
            <div className="text-sm text-gray-600">Lessons Completed</div>
          </div>
          
          <div>
            <div className="text-2xl font-bold text-purple-600">
              {formatTime(progress.totalTimeSpent)}
            </div>
            <div className="text-sm text-gray-600">Time Invested</div>
          </div>
        </div>
      </div>
    </div>
  );
};
