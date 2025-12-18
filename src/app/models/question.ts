export interface TestCase {
  input: string;
  output: string;
}

export interface Question {
  id: string;
  text: string;
  description?: string;
  options: string[];
  correctAnswer: string;
  testCases?: TestCase[];
  type: 'aptitude' | 'verbal' | 'technical' | 'coding';
}
