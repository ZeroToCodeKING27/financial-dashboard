import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const data = [
  { subject: "Science", pass: 72.33, fail: 27.67 },
  { subject: "Phys. Ed", pass: 86, fail: 14 },
  { subject: "Maths", pass: 71, fail: 29 },
  { subject: "English", pass: 73.67, fail: 26.33 },
  { subject: "Arts", pass: 77.67, fail: 22.33 },
];

export default function StudentPerformanceChart() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <Card className="w-full max-w-4xl shadow-2xl rounded-2xl">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Student Performance by Subject
          </h2>

          <div className="space-y-6">
            {data.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-700">
                    {item.subject}
                  </span>
                </div>

                <div className="w-full bg-gray-200 rounded-2xl overflow-hidden h-8 flex">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.pass}%` }}
                    transition={{ duration: 0.8 }}
                    className="bg-green-500 h-full flex items-center justify-center text-white text-sm font-semibold"
                  >
                    {item.pass}%
                  </motion.div>

                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.fail}%` }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="bg-red-500 h-full flex items-center justify-center text-white text-sm font-semibold"
                  >
                    {item.fail}%
                  </motion.div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-6 mt-8">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-sm" />
              <span className="text-sm text-gray-700">Pass</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-sm" />
              <span className="text-sm text-gray-700">Fail</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
