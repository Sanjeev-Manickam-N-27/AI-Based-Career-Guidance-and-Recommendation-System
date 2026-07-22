import requests
from bs4 import BeautifulSoup
import urllib.parse

def scrape_linkedin_jobs(keyword):
    """
    Scrapes the public LinkedIn job search page for a given keyword.
    Returns the total job count and a list of recent job postings.
    """
    url = f"https://www.linkedin.com/jobs/search?keywords={urllib.parse.quote(keyword)}&location=Worldwide"
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
    }
    
    try:
        res = requests.get(url, headers=headers, timeout=10)
        res.raise_for_status()
    except Exception as e:
        print(f"Error scraping LinkedIn: {e}")
        return {'job_count': 'Unknown', 'jobs': []}

    soup = BeautifulSoup(res.text, 'html.parser')
    
    # Extract total job count
    count_elem = soup.find('span', class_='results-context-header__job-count')
    job_count = count_elem.text.strip() if count_elem else 'High Demand'
    
    # Extract jobs
    job_cards = soup.find_all('div', class_='base-search-card__info')
    links = soup.find_all('a', class_='base-card__full-link')
    
    jobs = []
    # Take top 6 jobs for the UI
    for i in range(min(6, len(job_cards))):
        card = job_cards[i]
        
        title_elem = card.find('h3', class_='base-search-card__title')
        company_elem = card.find('a', class_='hidden-nested-link') or card.find('h4', class_='base-search-card__subtitle')
        location_elem = card.find('span', class_='job-search-card__location')
        time_elem = card.find('time', class_='job-search-card__listdate') or card.find('time', class_='job-search-card__listdate--new')
        
        title = title_elem.text.strip() if title_elem else 'Unknown Title'
        company = company_elem.text.strip() if company_elem else 'Unknown Company'
        location = location_elem.text.strip() if location_elem else 'Unknown Location'
        time_posted = time_elem.text.strip() if time_elem else 'Recently'
        
        link = links[i]['href'] if i < len(links) and 'href' in links[i].attrs else url
        
        jobs.append({
            'title': title,
            'company': company,
            'location': location,
            'time_posted': time_posted,
            'link': link
        })
        
    return {
        'job_count': job_count,
        'jobs': jobs
    }
