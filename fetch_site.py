import urllib.request
import re
import ssl

def fetch_url(url, output_file):
    print(f"Fetching {url}...")
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
    req = urllib.request.Request(url, headers=headers)
    try:
        # Ignore SSL certificate verification just in case
        ctx = ssl.create_default_context()
        ctx.check_hostname = False
        ctx.verify_mode = ssl.CERT_NONE
        
        with urllib.request.urlopen(req, context=ctx) as response:
            html = response.read().decode('utf-8')
            with open(output_file, 'w', encoding='utf-8') as f:
                f.write(html)
            print(f"Successfully saved to {output_file}")
            
            # Print title
            title_match = re.search(r'<title>(.*?)</title>', html, re.IGNORECASE)
            print("Title:", title_match.group(1) if title_match else "None")
            
            # Look for CSS stylesheets
            stylesheets = re.findall(r'<link[^>]*rel=["\']stylesheet["\'][^>]*href=["\'](.*?)["\']', html)
            print("Stylesheets found:", len(stylesheets))
            for ss in stylesheets[:3]:
                print(" -", ss)
                
            # Look for font links
            fonts = re.findall(r'https://fonts\.googleapis\.com[^"\']*|https://fonts\.gstatic\.com[^"\']*', html)
            if fonts:
                print("Fonts found:", list(set(fonts)))
            else:
                print("No google fonts links found directly.")
                
    except Exception as e:
        print(f"Error fetching {url}: {e}")

if __name__ == "__main__":
    fetch_url("https://malindimedia.com/", "s:/portfolio/malindi.html")
    fetch_url("https://www.framer.com/community/gallery/malindi-media-film-production/", "s:/portfolio/framer_gallery.html")
