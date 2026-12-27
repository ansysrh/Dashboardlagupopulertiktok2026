# Pakai: pip install pandas pyarrow  lalu  python olah_data.py
import json, pandas as pd
d = pd.read_parquet('tiktok_trending_songs_2026.parquet',
    columns=['created_at', 'region', 'language', 'video_use_count', 'duration_sec'])
d['t'] = pd.to_datetime(d.created_at, utc=True, format='mixed', errors='coerce')
tanpa = int(d.t.isna().sum())
d = d[d.t.dt.year == 2026]
nama = {'English': 'Inggris', 'non_vocal': 'Tanpa vokal', '': 'Tidak teridentifikasi',
        'Spanish': 'Spanyol', 'Portuguese': 'Portugis', 'Indonesian': 'Indonesia'}
bahasa = d.language.fillna('').map(lambda x: nama.get(x, 'Lainnya')).value_counts()
durasi = pd.cut(d.duration_sec, [0, 15, 30, 60, 1e9],
    labels=['1–15 dtk', '16–30 dtk', '31–60 dtk', '> 60 dtk']).value_counts(sort=False)
data = dict(total=len(d), tanpa=tanpa, median=int(d.video_use_count.median()),
    indonesia=int((d.region == 'ID').sum()),
    bulan={int(k): int(v) for k, v in d.t.dt.month.value_counts().sort_index().items()},
    negara={k: int(v) for k, v in d.region.value_counts().head(10).items()},
    bahasa={k: int(v) for k, v in bahasa.items()},
    durasi={str(k): int(v) for k, v in durasi.items()},
    titik=[{'x': int(r.duration_sec), 'y': round(r.video_use_count / 1e6, 3)} for r in d.itertuples()])
open('data.js', 'w', encoding='utf-8').write('const DATA=' + json.dumps(data) + ';\n')
print({k: v for k, v in data.items() if k != 'titik'})
