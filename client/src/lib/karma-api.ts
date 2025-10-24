
const KARMA_API_URL = 'https://gapapi.karmahq.xyz';

export interface KarmaGrant {
  _id: { $oid: string };
  details: {
    uid: string;
    data: {
      title: string;
      amount?: string;
      description?: string;
      proposalURL?: string;
    };
  };
  project: {
    details: {
      data: {
        title: string;
        description: string;
        imageURL?: string;
        links?: Array<{ type: string; url: string }>;
      };
    };
  };
  milestones?: Array<{
    uid: string;
    data: {
      title: string;
      description: string;
      endsAt?: number;
      startsAt?: number;
    };
    status?: {
      completed?: Array<any>;
    };
  }>;
  program?: Array<{
    name: string;
    metadata: {
      title: string;
      description: string;
    };
  }>;
}

export async function getKarmaGrants(
  communitySlug: string,
  page: number = 0,
  pageLimit: number = 100
): Promise<{ data: KarmaGrant[] }> {
  const url = `${KARMA_API_URL}/communities/${communitySlug}/grants?page=${page}&pageLimit=${pageLimit}`;
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  return response.json();
}

export async function getCommunityById(uidOrSlug: string) {
  const url = `${KARMA_API_URL}/communities/${uidOrSlug}`;
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  return response.json();
}
