import fs from 'fs';
import path from 'path';
import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'

// const loadGridSchema = z.object({
//   userId: z.number(),
//   gridName: z.string(),
// })
// export type LoadGridParams = z.infer<typeof loadGridSchema>

const GRID_CONFIG_PATH = path.resolve('gridConfig.json');

export const Route = createFileRoute('/api/loadgrid')({
  // validateSearch: (search) => loadGridSchema.parse(search),
  server: {
    handlers: {
      GET: async ({ request }) => {
        try {
          const url = new URL(request.url)
          const gridName = url.searchParams.get('gridName')
          const userId = url.searchParams.get('userId')
          console.log("API DITEMBAK!", url);

          if (!gridName || !userId) {
            return Response.json(
              { message: 'Both grid name and user ID are required' },
              { status: 400 }
            );
          }

          if (fs.existsSync(GRID_CONFIG_PATH)) {
            const configData = fs.readFileSync(GRID_CONFIG_PATH, 'utf-8');
            const config = JSON.parse(configData);

            // Gabungkan gridName dan userId untuk membuat key unik
            const gridKey = `${gridName}-${userId}`;

            const gridConfig = config[gridKey];

            if (gridConfig) {
              return Response.json(gridConfig, { status: 200 });
            } else {
              return Response.json(
                { message: `Grid configuration for "${gridKey}" not found` },
                { status: 404 }
              );
            }
          } else {
            return Response.json(
              { message: 'No configurations found', data: {} },
              { status: 200 }
            );
          }
        } catch (error) {
          console.error(error);
          return Response.json(
            { message: 'Failed to load grid configuration', error },
            { status: 500 }
          );
        }

      }
    }
  }
  // component: RouteComponent,
})




// import path from 'path'
// import fs from 'node:fs';

// const GRID_CONFIG_PATH = path.resolve('gridConfig.json');

// export const GET = async ({ request }: { request: Request }) => {
//   try {
//     console.log("API DITEMBAK!");
//     const url = new URL(request.url)
//     const gridName = url.searchParams.get('gridName')
//     const userId = url.searchParams.get('userId')

//     if (!gridName || !userId) {
//       return Response.json(
//         { message: 'Both grid name and user ID are required' }, 
//         { status: 400 }
//       )
//     }

//     if (fs.existsSync(GRID_CONFIG_PATH)) {
//       const config = JSON.parse(fs.readFileSync(GRID_CONFIG_PATH, 'utf-8'))
//       const gridKey = `${gridName}-${userId}`;  // Gabungkan gridName dan userId untuk membuat key unik
//       const gridConfig = config[gridKey]

//       if (gridConfig) {
//         return Response.json(gridConfig, { status: 200 }) 
//       } else {
//         return Response.json(
//           { message: `Grid configuration for "${gridKey}" not found` },
//           { status: 404 }
//         );
//       }
//     }

//     // Jika tidak ada data, kirim object kosong agar fetch tidak error
//     return Response.json(
//       { message: 'No configurations found', data: {} },
//       { status: 200 }
//     );

//   } catch (error) {
//     console.error('API Error:', error)
//     return Response.json(
//       { message: 'Failed to load grid configuration', error },
//       { status: 500 }
//     );
//   }
// }

// // export async function GETS(req: Request) {
// //   try {
// //     const url = new URL(req.url);
// //     const gridName = url.searchParams.get('gridName'); // Normalisasi ke lowercase
// //     const userId = url.searchParams.get('userId'); // Ambil userId dari parameter query

// //     if (!gridName || !userId) {
// //       return json(
// //         { message: 'Both grid name and user ID are required' },
// //         { status: 400 }
// //       );
// //     }

// //     if (fs.existsSync(GRID_CONFIG_PATH)) {
// //       const configData = fs.readFileSync(GRID_CONFIG_PATH, 'utf-8');
// //       const config = JSON.parse(configData);

// //       // Gabungkan gridName dan userId untuk membuat key unik
// //       const gridKey = `${gridName}-${userId}`;

// //       const gridConfig = config[gridKey];

// //       if (gridConfig) {
// //         return NextResponse.json(gridConfig, { status: 200 });
// //       } else {
// //         return NextResponse.json(
// //           { message: `Grid configuration for "${gridKey}" not found` },
// //           { status: 404 }
// //         );
// //       }
// //     } else {
// //       return NextResponse.json(
// //         { message: 'No configurations found', data: {} },
// //         { status: 200 }
// //       );
// //     }
// //   } catch (error) {
// //     console.error(error);
// //     return NextResponse.json(
// //       { message: 'Failed to load grid configuration', error },
// //       { status: 500 }
// //     );
// //   }
// // }
