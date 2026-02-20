import connectMongo from "@/utils/connect-db";
import { NextRequest, NextResponse as res } from "next/server";
import Ticket from "../models/ticket";
import { ResponseStatistics, Statistics } from "@/types";

export const GET = async (
  req: NextRequest,
): Promise<
  res<
    | ResponseStatistics
    | { success: boolean; message: string; error_message: string | false }
  >
> => {
  try {
    await connectMongo();

    const now = new Date().getTime();
    const start_of_week = new Date(
      now - new Date().getDay() * 24 * 60 * 60 * 1000,
    );
    const start_of_mounth = new Date(
      now - new Date().getDate() * 24 * 60 * 60 * 1000,
    );

    const start_of_year = new Date(
      now - new Date(new Date().getFullYear(), 0, 1).getTime(),
    );

    const analyse = await Ticket.aggregate<Statistics>([
      {
        $facet: {
          total_tickets: [{ $count: "total_tickets_count" }],
          tickets_by_category: [
            { $group: { _id: "$category", count: { $sum: 1 } } },
          ],
          critical_tickets: [{ $match: { priority: { $gte: 3 } } }],
          critical_tickets_count: [
            { $match: { priority: { $gte: 3 } } },
            { $count: "critical_tickets_count" },
          ],

          continuous: [
            { $match: { status: "Devam Ediyor" } },
            { $count: "continuous_tickets_count" },
          ],
          waiting: [
            { $match: { status: "Beklemede" } },
            { $count: "Waiting_tickets_count" },
          ],

          solved: [
            { $match: { status: "Çözüldü" } },
            { $count: "solved_tickets_count" },
          ],

          average_priority: [
            {
              $group: {
                _id: null,
                total_priority: { $sum: "$priority" },
                count: { $sum: 1 },
              },
            },
            {
              $project: {
                _id: 0,
                average_priority: {
                  $round: [{ $divide: ["$total_priority", "$count"] }, 2],
                },
              },
            },
          ],
          ratio_of_solved: [
            {
              $group: {
                _id: null,
                total_tickets: { $sum: 1 },
                solved_count: {
                  $sum: { $cond: [{ $eq: ["$status", "Çözüldü"] }, 1, 0] },
                },
              },
            },
            {
              $project: {
                _id: 0,
                ratio_of_solved: {
                  $round: [
                    {
                      $multiply: [
                        { $divide: ["$solved_count", "$total_tickets"] },
                        100,
                      ],
                    },
                    2,
                  ],
                },
              },
            },
          ],
          generated_today: [
            {
              $match: {
                createdAt: {
                  $gte: new Date(
                    new Date().getTime() -
                      new Date().getHours() * 60 * 60 * 1000,
                  ),
                  $lte: new Date(),
                },
              },
            },
            {
              $count: "generated_today",
            },
          ],

          generated_this_week: [
            {
              $match: {
                createdAt: { $gte: start_of_week, $lte: new Date() },
              },
            },
            { $count: "generated_this_week" },
          ],
          generated_this_month: [
            {
              $match: {
                createdAt: { $gte: start_of_mounth, $lte: new Date() },
              },
            },
            { $count: "generated_this_mounth" },
          ],
          generated_this_year: [
            {
              $match: { createdAt: { $gt: start_of_year, $lte: new Date() } },
            },
            {
              $count: "generated_this_year",
            },
          ],
        },
      },
    ]);

    return res.json({
      success: true,
      message: "Analiz başarıyla sonuçlandı.",
      analyse,
    });
  } catch (error) {
    return res.json(
      {
        success: false,
        message: "Analiz yapılırken bir sorun oluştu.",
        error_message: error instanceof Error && error.message,
      },
      {
        status: 500,
      },
    );
  }
};
