import supabase from "./supabase-client.js";
import { useEffect } from "react";
function Dashboard() {

    useEffect(()=>{
        fetchMetrics();
    }, []);
    async function fetchMetrics(){
        const { data, error } = await supabase
        .from('sales_deals')
        .select(
          `
          name,
          value
          `,
        )
        .order('value', { ascending: false })
        
        if (error) {
          console.log(error)
        }
        console.log(data)
    }

    return (
        <div className="dashboard-wrapper">
        <div className="chart-container">
            <h2>Total Sales This Quarter ($)</h2>
        </div>
        </div>
    );
}

export default Dashboard;