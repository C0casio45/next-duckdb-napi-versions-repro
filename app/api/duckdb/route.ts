import duckdb from "duckdb";
import { NextResponse } from "next/server";

export async function GET() {
  const db = new duckdb.Database(":memory:");
  const rows = await new Promise((resolve, reject) => {
    db.all("SELECT 42 AS answer", (err, res) => (err ? reject(err) : resolve(res)));
  });
  return NextResponse.json(rows);
}
