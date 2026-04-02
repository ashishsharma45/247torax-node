// Import necessary modules
import { useEffect, useState } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import axios from 'axios';

import { getDescription } from '@/Layout/Search/service';

const NearMe = dynamic(() => import('@/Layout/NearMe'));

// Google Maps Geocoding API key (replace with your own)
const GOOGLE_MAPS_API_KEY = 'AIzaSyAykFVXOLfdo0XXpwPteKF_UF2Ig4ku4ds';

// Function to fetch current location
const getCurrentLocation = async () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'));
    }

    navigator.geolocation.getCurrentPosition(
      position => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      error => {
        console.log(error);
        reject(error);
      },
    );
  });
};

// Function to get state name from coordinates using Google Maps Geocoding API
const getStateFromCoordinates = async (latitude: number, longitude: number) => {
  try {
    console.log(`${latitude},${longitude}`);
    const response = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json`, {
      params: {
        latlng: `${latitude},${longitude}`,
        key: GOOGLE_MAPS_API_KEY,
      },
    });
    const { results } = response.data;
    console.log(results);
    if (results && results.length > 0) {
      // Find the state component in the address components
      const addressComponents = results[0].address_components;
      const stateComponent = addressComponents.find((component: any) =>
        component.types.includes('administrative_area_level_1'),
      );
      if (stateComponent) {
        return stateComponent.long_name; // You can use long_name if you want full state name
      }
    } else {
      return 'bangalore';
    }
  } catch (error) {
    console.log(error);
  }
};

const Index = ({ getDescriptions }: any) => {
  const [currentLocation, setCurrentLocation] = useState<any>(null);
  const homePage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: '247torax #1 Escort Classified Site | Call Girl in India | Blogs',
    description:
      'Meet with the high-profile call girls in your city. Find the call girl in Chennai, Bangalore, Hyderabad, Jaipur, Pune, Mumbai, Udaipur. POST YOUR AD absolutely FREE!',
    url: process.env.REACT_BASE_URL + '/call-girl-near-me',
  };
  useEffect(() => {
    // Fetch current location when component mounts
    getCurrentLocation()
      .then((location: any) => {
        // Use reverse geocoding to get state name
        getStateFromCoordinates(location.latitude, location.longitude)
          .then((state: string) => {
            setCurrentLocation({
              latitude: location.latitude,
              longitude: location.longitude,
              state: state,
            });
          })
          .catch((error: any) => {
            console.error('Error fetching state from coordinates:', error);
          });
      })
      .catch((error: any) => {
        console.error('Error fetching current location:', error);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array ensures useEffect runs only once

  return (
    <>
      <Head>
        <title>{getDescriptions.data?.titleTag}</title>
        <meta name="description" content={getDescriptions.data?.descriptionTag} />
        <meta name="keyword" content={getDescriptions.data?.keywordTag} />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homePage) }}></script>
      </Head>
      <NearMe currentLocation={currentLocation?.state} descriptionData={getDescriptions.data} />
    </>
  );
};

Index.auth = false;
Index.meta = {
  title: 'Call Near Me',
};

export const getServerSideProps = async ({ req }: any) => {
  const urlParts = req.headers['x-forwarded-host'].split('.');
  if (urlParts.length >= 3) {
    return {
      redirect: {
        destination: `https://247torax.com${req.url}`,
        permanent: false, // Set to true if this is a permanent redirect (301)
      },
    };
  }
  const getDescriptions = (await getDescription({
    payload: {
      category: 'escorts',
      page: 'near-me',
    },
  })) as any;

  // Pass data to the page via props
  return { props: { getDescriptions } };
};

export default Index;
