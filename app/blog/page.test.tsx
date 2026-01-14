import { render, screen } from '@testing-library/react';
import BlogPage from './page';
import { getBlogPosts } from '@/lib/get-blogs';

// ✅ mock server function
jest.mock('@/lib/get-blogs', () => ({
  getBlogPosts: jest.fn(),
}));

const mockBlogs = [
  {
    id: 1,
    documentId: 'doc1',
    title: 'First Blog',
    slug: 'first-blog',
    publishedAt: '2024-01-01',
  },
  {
    id: 2,
    documentId: 'doc2',
    title: 'Second Blog',
    slug: 'second-blog',
    publishedAt: '2024-01-02',
  },
];

describe('BlogPage', () => {
  it('renders blogs with pagination', async () => {
    // ✅ mock API response
    (getBlogPosts as jest.Mock).mockResolvedValue({
      blogs: mockBlogs,
      pagination: {
        page: 1,
        pageCount: 3,
        pageSize: 5,
        total: 15,
      },
    });

    // ✅ render server component
    const page = await BlogPage({
      searchParams: Promise.resolve({ page: '1' }),
    });

    render(page);

    // ✅ assertions
    expect(screen.getByText('Blogs')).toBeInTheDocument();
    expect(screen.getByText('First Blog')).toBeInTheDocument();
    expect(screen.getByText('Second Blog')).toBeInTheDocument();
    /* expect(screen.getAllByText('Read More →')).toBeInTheDocument(); */
    const links = screen.getAllByText('Read More →');
    links.forEach((link) => {
      expect(link).toBeInTheDocument();
    });

    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('renders empty state when no blogs', async () => {
    (getBlogPosts as jest.Mock).mockResolvedValue({
      blogs: [],
      pagination: {
        page: 1,
        pageCount: 1,
        pageSize: 5,
        total: 0,
      },
    });

    const page = await BlogPage({
      searchParams: Promise.resolve({}),
    });

    render(page);

    expect(screen.getByText('No blogs found.')).toBeInTheDocument();
  });

  it('passes search query correctly', async () => {
    (getBlogPosts as jest.Mock).mockResolvedValue({
      blogs: mockBlogs,
      pagination: {
        page: 2,
        pageCount: 3,
        pageSize: 5,
        total: 15,
      },
    });

    const page = await BlogPage({
      searchParams: Promise.resolve({
        page: '2',
        search: 'react',
      }),
    });

    render(page);
    expect(getBlogPosts).toHaveBeenLastCalledWith(2, 3, 'react');
  });
});
