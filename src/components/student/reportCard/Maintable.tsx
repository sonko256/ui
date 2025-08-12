import stringifyAgg from "../../../utils/stringifyGrade";
import { Payload } from "./ReportCard"

export default function MainTable({ payload, heading }: MainTableProps){
    return(
        <div className="mt-4">
        <h1 className="text-center text-purple-800">{ heading }</h1>

        <table className="min-w-full table-auto border-collapse">
            <thead>
                <tr className="backdrop-blur-md text-left bg-purple-300">
                    <th className="px-2 border border-slate-600">SUBJECT</th>
                    <th className="border border-slate-600">TOTAL MARK(100)</th>
                    <th className="border border-slate-600">GRADE</th>
                    <th className="border border-slate-600">REMARKS</th>
                    <th className="border border-slate-600">TEACHER</th>
                </tr>
            </thead>
            <tbody>
            {payload?.endMarkData.subdata.map(stat => 
                <tr key={stat.subjectId} className="border-[1px] border-purple-400 hover:bg-purple-200">
                    <td className="px-1 border border-slate-600">{stat.name}</td>
                    <td className="border border-slate-600">{stat.mark}</td>
                    <td className="border border-slate-600">{stringifyAgg(stat.agg)}</td>
                    <td className="border border-slate-600">{stat.remark}</td>
                    <td className="border border-slate-600"></td>
                </tr>
            )}
            <tr>
                <td colSpan={2} className="bg-purple-500 text-center">
                    AGGREGATES: {payload?.endMarkData.totalAgg}
                </td>
                <td colSpan={3} className="bg-purple-500 text-center">
                    DIVISION: {payload?.endMarkData.division}
                </td>
            </tr>
            </tbody>
        </table>
    </div>
    )
}

interface MainTableProps {
    payload: Payload;
    heading: string;
}