import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ExercisePrompt from '../components/shared/ExercisePrompt';

const mockExercise = {
  id: 'ex1',
  type: 'PHONICS',
  question: 'What sound does the letter A make?',
  answer: 'a',
  options: JSON.stringify(['a', 'b', 'c', 'd']),
};

describe('ExercisePrompt', () => {
  it('renders the question', () => {
    render(<ExercisePrompt exercise={mockExercise} onAnswer={() => {}} disabled={false} />);
    expect(screen.getByText('What sound does the letter A make?')).toBeInTheDocument();
  });

  it('renders all options', () => {
    render(<ExercisePrompt exercise={mockExercise} onAnswer={() => {}} disabled={false} />);
    ['a', 'b', 'c', 'd'].forEach((opt) => {
      expect(screen.getByText(opt)).toBeInTheDocument();
    });
  });

  it('calls onAnswer when an option is selected', async () => {
    const onAnswer = jest.fn().mockResolvedValue();
    render(<ExercisePrompt exercise={mockExercise} onAnswer={onAnswer} disabled={false} />);
    fireEvent.click(screen.getByText('a'));
    await waitFor(() => expect(onAnswer).toHaveBeenCalled());
    expect(onAnswer).toHaveBeenCalledWith(expect.objectContaining({ answer: 'a', isCorrect: true }));
  });

  it('identifies wrong answers correctly', async () => {
    const onAnswer = jest.fn().mockResolvedValue();
    render(<ExercisePrompt exercise={mockExercise} onAnswer={onAnswer} disabled={false} />);
    fireEvent.click(screen.getByText('b'));
    await waitFor(() => expect(onAnswer).toHaveBeenCalled());
    expect(onAnswer).toHaveBeenCalledWith(expect.objectContaining({ answer: 'b', isCorrect: false }));
  });

  it('renders HANDWRITING type with Done button', () => {
    const hwExercise = { ...mockExercise, type: 'HANDWRITING', options: null };
    render(<ExercisePrompt exercise={hwExercise} onAnswer={() => {}} disabled={false} />);
    expect(screen.getByText(/Done/)).toBeInTheDocument();
    expect(screen.getByText('A')).toBeInTheDocument();
  });
});
