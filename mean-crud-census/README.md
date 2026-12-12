# MEAN Census Application

SDC360 Final Practical — Dennis Franks Jr.

A MEAN stack application for creating, reading, updating and deleting census records. The list displays year, census taker, household size, state and city in that order, with edit/delete controls. The add and edit forms include all seven census fields.

## Run locally (Windows PowerShell)

Ensure MongoDB is running locally on port 27017. From this application folder:

```powershell
npm.cmd ci
cd node-rest-api
npm.cmd ci
cd ..
npm.cmd run server
```

Open a second terminal in this application folder and run `npm.cmd start`. Browse to http://localhost:4200. The backend runs on port 8000 and uses the separate `mean-census` database. Stop both terminals with Ctrl+C when finished.

## Verify

Add a sample record, verify the list, edit all fields, reopen to verify persistence, and delete the sample record. Use fictional household information for screenshots.
