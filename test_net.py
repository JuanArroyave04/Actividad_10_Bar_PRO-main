import urllib.request
urls = [
 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
 'https://images.pexels.com/photos/337377/pexels-photo-337377.jpeg?auto=compress&cs=tinysrgb&w=1000'
]
for u in urls:
    try:
        r = urllib.request.urlopen(u, timeout=10)
        print(u, 'OK', r.getcode(), r.info().get_content_type())
    except Exception as e:
        print(u, 'ERR', e)
