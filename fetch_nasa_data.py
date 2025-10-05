
"""Simple demo script to download a few NASA GIBS tiles for offline caching.
This is for demonstration only. For production use Google Earth Engine or Earthdata APIs.
"""
import os, requests

TEMPLATE = 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/{layer}/default/{time}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg'

def fetch(layer='MODIS_Terra_CorrectedReflectance_TrueColor', time='2023-07-01', z=5, x=17, y=11, out='data'):
    url = TEMPLATE.format(layer=layer, time=time, z=z, x=x, y=y)
    os.makedirs(out, exist_ok=True)
    fname = os.path.join(out, f"{layer.replace('/','_')}_{time}_{z}_{x}_{y}.jpg")
    r = requests.get(url, stream=True)
    if r.status_code == 200:
        with open(fname,'wb') as f:
            for chunk in r.iter_content(1024*8):
                f.write(chunk)
        print('Saved', fname)
    else:
        print('Failed', r.status_code, url)

if __name__ == '__main__':
    fetch()
    fetch(layer='VIIRS_SNPP_CityLights_2012', time='2012-01-01')
