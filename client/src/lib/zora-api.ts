
const ZORA_API_URL = 'https://api.zora.co/graphql';

export interface ZoraProfile {
  handle?: string;
  displayName?: string;
  bio?: string;
  avatar?: {
    medium?: string;
  };
  creatorCoin?: {
    address?: string;
    marketCap?: string;
    marketCapDelta24h?: string;
  };
}

export interface ZoraCoin {
  id?: string;
  name?: string;
  symbol?: string;
  description?: string;
  address?: string;
  chainId?: number;
  totalSupply?: string;
  totalVolume?: string;
  volume24h?: string;
  marketCap?: string;
  marketCapDelta24h?: string;
  uniqueHolders?: number;
  createdAt?: string;
  mediaContent?: {
    previewImage?: {
      medium?: string;
    };
  };
}

export async function getZoraProfile(identifier: string): Promise<{ data?: { profile?: ZoraProfile } }> {
  const query = `
    query GetProfile($identifier: String!) {
      profile(identifier: $identifier) {
        id
        handle
        displayName
        bio
        avatar {
          medium
        }
        creatorCoin {
          address
          marketCap
          marketCapDelta24h
        }
      }
    }
  `;

  const response = await fetch(ZORA_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables: { identifier },
    }),
  });

  return response.json();
}

export async function getProfileCoins(
  identifier: string,
  count: number = 20,
  after?: string
): Promise<{ data?: { profile?: { createdCoins?: { edges?: Array<{ node?: ZoraCoin }> } } } }> {
  const query = `
    query GetProfileCoins($identifier: String!, $count: Int, $after: String) {
      profile(identifier: $identifier) {
        id
        handle
        createdCoins(first: $count, after: $after) {
          count
          edges {
            node {
              id
              name
              symbol
              description
              address
              chainId
              totalSupply
              totalVolume
              volume24h
              marketCap
              marketCapDelta24h
              uniqueHolders
              createdAt
              mediaContent {
                previewImage {
                  medium
                }
              }
            }
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    }
  `;

  const response = await fetch(ZORA_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables: { identifier, count, after },
    }),
  });

  return response.json();
}
