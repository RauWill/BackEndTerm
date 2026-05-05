import { render, screen, fireEvent } from '@testing-library/react';
import LessonCard from '../components/shared/LessonCard';

const mockLesson = {
  id: '1',
  title: 'The Letter A',
  description: 'Learn the letter A',
  difficulty: 'EASY',
  xpReward: 10,
  _count: { exercises: 3 },
};

describe('LessonCard', () => {
  it('renders lesson title', () => {
    render(<LessonCard lesson={mockLesson} isLocked={false} isActive={false} onClick={() => {}} />);
    expect(screen.getByText('The Letter A')).toBeInTheDocument();
  });

  it('shows lock icon when locked', () => {
    render(<LessonCard lesson={mockLesson} isLocked isActive={false} onClick={() => {}} />);
    expect(screen.getByText(/🔒/)).toBeInTheDocument();
  });

  it('calls onClick when not locked', () => {
    const onClick = jest.fn();
    render(<LessonCard lesson={mockLesson} isLocked={false} isActive={false} onClick={onClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when locked', () => {
    const onClick = jest.fn();
    render(<LessonCard lesson={mockLesson} isLocked isActive={false} onClick={onClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('shows stars when lesson is completed', () => {
    const progress = { completedAt: new Date().toISOString(), stars: 3 };
    render(<LessonCard lesson={mockLesson} progress={progress} isLocked={false} isActive={false} onClick={() => {}} />);
    expect(screen.getByLabelText('3 stars')).toBeInTheDocument();
  });

  it('shows XP reward', () => {
    render(<LessonCard lesson={mockLesson} isLocked={false} isActive={false} onClick={() => {}} />);
    expect(screen.getByText(/10 XP/)).toBeInTheDocument();
  });
});
