import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('lodash', () => ({
  throttle: jest.fn((fn) => fn),
}));
jest.mock('axios');

const mockGet = jest.fn();
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('throttledGetDataFromApi', () => {
  beforeEach(() => {
    mockGet.mockResolvedValue({ data: { ok: true } });
    mockedAxios.create.mockReturnValue({ get: mockGet } as never);
  });

  test('should create instance with provided base url', async () => {
    await throttledGetDataFromApi('/user');

    expect(mockedAxios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const url = '/user/1';
    await throttledGetDataFromApi(url);

    expect(mockGet).toHaveBeenCalledWith(url);
  });

  test('should return response data', async () => {
    const data = { id: 1, title: 'user' };

    mockGet.mockResolvedValue({ data });

    await expect(throttledGetDataFromApi('/user/1')).resolves.toEqual(data);
  });
});
