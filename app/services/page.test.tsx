import { render, screen } from '@testing-library/react';
import ServicesPage from '@/app/services/page';
import { getServices } from '@/lib/get-services';
import { Service } from '@/types/Service';

// mock getServices
jest.mock('@/lib/get-services', () => ({
  getServices: jest.fn(),
}));

// mock ServiceCard
jest.mock('@/components/ServiceCard', () => ({
  __esModule: true,
  default: ({ service }: { service: Service }) => (
    <div data-testid="service-card">{service.title}</div>
  ),
}));

describe('ServicesPage', () => {
  it('renders heading and description', async () => {
    (getServices as jest.Mock).mockResolvedValue([]);

    const Page = await ServicesPage();
    render(Page);

    expect(screen.getByText('Our Services')).toBeInTheDocument();
    expect(screen.getByText(/end-to-end solutions to build and scale/i)).toBeInTheDocument();
  });

  it('calls getServices', async () => {
    (getServices as jest.Mock).mockResolvedValue([]);

    await ServicesPage();

    expect(getServices).toHaveBeenCalledTimes(2);
  });

  it('renders service cards', async () => {
    (getServices as jest.Mock).mockResolvedValue([
      { id: 1, title: 'Web Development' },
      { id: 2, title: 'UI/UX Design' },
    ]);

    const Page = await ServicesPage();
    render(Page);

    expect(screen.getAllByTestId('service-card')).toHaveLength(2);
  });

  it('renders no cards when services are empty', async () => {
    (getServices as jest.Mock).mockResolvedValue([]);

    const Page = await ServicesPage();
    render(Page);

    expect(screen.queryAllByTestId('service-card')).toHaveLength(0);
  });
});
