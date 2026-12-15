"""Recent reviews from PubMed (NCBI E-utilities). Only the test name is sent."""
import httpx

BASE = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/"

async def search(term: str, limit: int = 3) -> list[dict]:
    async with httpx.AsyncClient(timeout=15) as client:
        q = {"db": "pubmed", "retmode": "json", "retmax": limit, "sort": "pub_date",
             "term": f"{term}[Title] AND review[Publication Type]"}
        ids = (await client.get(BASE + "esearch.fcgi", params=q)).json()["esearchresult"]["idlist"]
        if not ids:
            return []
        s = {"db": "pubmed", "retmode": "json", "id": ",".join(ids)}
        data = (await client.get(BASE + "esummary.fcgi", params=s)).json()["result"]
    return [{"title": data[i]["title"], "url": f"https://pubmed.ncbi.nlm.nih.gov/{i}/"} for i in ids]
