import BlogDetailsPage from '@/app/blog/[slug]/page';
import { render, screen } from '@testing-library/react';
import { getBlog } from '@/lib/blog-details';

// mock next/navigation
jest.mock('next/navigation', () => ({
  notFound: jest.fn(),
}));

// mock data fetch
jest.mock('@/lib/blog-details', () => ({
  getBlog: jest.fn(),
}));

describe('BlogDetailsPage', () => {
  it('renders blog title when blog exists', async () => {
    (getBlog as jest.Mock).mockResolvedValue({
      title: 'Test Blog',
    });

    const Page = await BlogDetailsPage({
      params: Promise.resolve({ slug: 'test-blog' }),
    });

    render(Page as React.ReactElement);

    expect(screen.getByText('Test Blog')).toBeInTheDocument();
  });
});
