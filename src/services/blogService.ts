import { API_BASE_URL } from '@/config/api';

export interface BlogPost {
  _id: string;
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  featured: boolean;
  imageUrl?: string;
}

export interface BlogsResponse {
  success: boolean;
  count: number;
  data: BlogPost[];
}

export interface BlogResponse {
  success: boolean;
  data: BlogPost;
}

// Fallback static data for when API is unavailable
const fallbackPosts: BlogPost[] = [
  {
    _id: "1",
    id: 1,
    slug: "molecular-testing-culture-sensitivity",
    title: "Understanding Molecular Testing and Culture Sensitivity: Why Precision Matters in 2025",
    excerpt: "Learn how advanced molecular tests and culture sensitivity testing help doctors prescribe the right medicine faster, reducing antibiotic resistance and improving recovery times.",
    category: "Diagnostics",
    author: "Dr. Sharma",
    date: "December 15, 2025",
    readTime: "5 min read",
    featured: true,
  },
  {
    _id: "2",
    id: 2,
    slug: "importance-regular-blood-tests",
    title: "Why Regular Blood Tests Are Your Best Investment in Health",
    excerpt: "Discover how routine blood work can detect potential health issues early, saving you time, money, and most importantly, giving you peace of mind about your wellbeing.",
    category: "Wellness",
    author: "Dr. Patel",
    date: "December 10, 2025",
    readTime: "4 min read",
    featured: false,
  },
  {
    _id: "3",
    id: 3,
    slug: "thyroid-health-complete-guide",
    title: "Thyroid Health: A Complete Guide to Understanding Your Thyroid Panel",
    excerpt: "Everything you need to know about thyroid tests, what your results mean, and when you should get tested for thyroid disorders.",
    category: "Hormones",
    author: "Dr. Sharma",
    date: "December 5, 2025",
    readTime: "6 min read",
    featured: false,
  },
  {
    _id: "4",
    id: 4,
    slug: "preparing-for-lab-tests",
    title: "How to Prepare for Your Lab Tests: A Patient-Friendly Guide",
    excerpt: "Simple tips and guidelines to ensure your lab test results are accurate. Learn about fasting requirements, what to avoid, and how to make your visit stress-free.",
    category: "Patient Guide",
    author: "Lab Team",
    date: "November 28, 2025",
    readTime: "3 min read",
    featured: false,
  },
];

export const getBlogPosts = async (): Promise<BlogsResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/blog`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch blog posts');
    }

    return data;
  } catch (error) {
    // Return fallback data if API fails
    console.log('Using fallback blog data');
    return {
      success: true,
      count: fallbackPosts.length,
      data: fallbackPosts,
    };
  }
};

export const getBlogPostBySlug = async (slug: string): Promise<BlogResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/blog/${slug}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch blog post');
    }

    return data;
  } catch (error) {
    // Return fallback data if API fails
    const post = fallbackPosts.find(p => p.slug === slug);
    if (post) {
      return { success: true, data: post };
    }
    throw new Error('Blog post not found');
  }
};

export const getFeaturedPosts = async (): Promise<BlogsResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/blog?featured=true`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch featured posts');
    }

    return data;
  } catch (error) {
    // Return fallback featured posts
    const featured = fallbackPosts.filter(p => p.featured);
    return {
      success: true,
      count: featured.length,
      data: featured,
    };
  }
};
