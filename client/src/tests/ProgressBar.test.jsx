import { render, screen } from '@testing-library/react';
import ProgressBar from '../components/shared/ProgressBar';

describe('ProgressBar', () => {
  it('renders without crashing', () => {
    render(<ProgressBar value={50} />);
  });

  it('shows label when showLabel is true', () => {
    render(<ProgressBar value={60} max={100} showLabel />);
    expect(screen.getByText('60%')).toBeInTheDocument();
  });

  it('clamps value to 100 when over max', () => {
    render(<ProgressBar value={150} max={100} showLabel />);
    expect(screen.getByText('100%')).toBeInTheDocument();
  });

  it('clamps value to 0 when negative', () => {
    render(<ProgressBar value={-10} max={100} showLabel />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });

  it('handles zero max gracefully', () => {
    render(<ProgressBar value={5} max={0} showLabel />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });
});
