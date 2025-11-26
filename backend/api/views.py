import os
import pandas as pd
from django.conf import settings
from rest_framework.decorators import api_view
from rest_framework.response import Response

EXCEL_PATH = os.path.join(settings.BASE_DIR, "api", "data", "real_estate.xlsx")
DF = None

def load_excel():
    global DF
    if DF is None:
        DF = pd.read_excel(EXCEL_PATH)
    return DF

@api_view(["POST"])
def analyze_area(request):
    query = request.data.get("query", "").strip()
    if not query:
        return Response({"error": "Query is required."}, status=400)

    try:
        df = load_excel()
    except Exception:
        return Response(
            {"error": f"Excel file missing or unreadable at {EXCEL_PATH}"},
            status=500,
        )

    filtered = df[df["Area"].astype(str).str.contains(query, case=False, na=False)]

    if filtered.empty:
        return Response(
            {
                "summary": f"No records found for '{query}'. Try another area name.",
                "chart": [],
                "table": [],
            },
            status=200,
        )

    summary = f"Found {len(filtered)} records for '{query}'."

    chart_data = (
        filtered.groupby("Year")
        .mean(numeric_only=True)[["Price", "Demand"]]
        .reset_index()
        .to_dict(orient="records")
    )

    table_data = filtered.to_dict(orient="records")

    return Response(
        {
            "summary": summary,
            "chart": chart_data,
            "table": table_data,
        }
    )
