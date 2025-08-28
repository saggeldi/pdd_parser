const fs = require('fs').promises;
const path = require('path');

async function fetchPro() {
    try {
    const result = await fetch("https://mobile.yangkeduo.com/proxy/api/api/search/opt/24117/groups?pdduid=7702537668105&source=search&opt_type=3&white_ground_pic_goods_id=0&refer_tab=[999999,+9489,+9483,+24117,+24116,+21494]&opt1_id=9419&opt2_id=999999&opt_name=%E5%B8%A6%E9%B1%BC&_x_link_id=09c458e6f83f11c2c64ae47d60e19eb5&flip=0%3B0%3B0%3B0%3B7233fd43-181f-abd7-d791-d0b15c7ce59f%3B%2F180%3B0%3B0%3Bd400776d29e99ad1b9760af587d3beb7&offset=0&count=100&list_id=ffe4jt0yfc&sort_type=default&filter=&tab_enable=1&anti_content=0asAfxvyuiIyy992q2mAUviyBu2B6UkB8Z_k3t-jw7J1Ra7jJdqeljp_Gcy5d8kIg8jizURLlkQ28dPUYtEhN42l6gZPOX3VYGsDwyZyxMDg2w2ePSQ8jQaBho0i9rcoqWcAJ2of49P2riTumW34-LhyNwv3oomJ14fHNbKlPEOoyFbBrHB7SfrD30OUyvgW9Tho4G8X3C6Mr9qopQo9JclW9It82vx2FaATUTeAojDuXx0RiZ_Ea7XErmuhN2Dr4CNpJr2pHnD3BqHmYVnMFFBaBhb-Gx47EkY36vH4mLw_xvgGX2J361KyhOtD-sMb93ea5L9gbLGtbZb9DmubiVal97hESOo0mrerH2F8j6MlhD9Oo8xcPIBnN-Di5IN97-BTntxYlaVVOBn1tSKugslfjGtTXLCEbDle2wnOOTpZKTo5PgHMDwyrkCUedoKGActGLhP-vV_ZH-zW_aemIpkX4jf6W43APpg_U4v3lzwOafmuI467dYbd0vaEEGDvpRxIrZrOTIaQlPi9ZHP6ImDAugVf9Kc5Mz3lEs67BZSQFYMJw1d48KVUX5MlSjp11Df5g4Yvg8M6sQpFKsn616kyKkZd7Z0Lc1FoVwZf_wPEZJvEf1ky1iglj_GgpZw3OadpduI78WCPtzKtEv1dzPKS3e1_-EX7zgT3L7ex1wL3DZmdWiABkSf-JSVGE_Z-1F6y-kbQuoMnEHiJw8KAleEV-j7SR8mAGxqfYYxYNjGrQiRoOVAdzwuRgvcOoAaoHpRKVpQnqAIlmEWkuBrBoya8X9yf6xRxpyQou5Jz75Ldvj40U_4cekCQaLnKrQRUJfg5WZ0F1GMTaBi8widN88wEsXSdPZITD8aIkNIDRTt9p-C2rIYfAPi84pfQ8MMfa8znLpoq&opt_source=search_opt_goods", {
        "headers": {
            "accept": "application/json, text/plain, */*",
            "accept-language": "ru,en-US;q=0.9,en;q=0.8",
            "priority": "u=1, i",
            "sec-ch-ua": "\"Not;A=Brand\";v=\"99\", \"Google Chrome\";v=\"139\", \"Chromium\";v=\"139\"",
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": "\"macOS\"",
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-origin",
            "verifyauthtoken": "WwZpbeQldCdDDfrWt2HDRw49835fc325c7b30da",
            "cookie": "api_uid=Ck44DWiu/EYGmQBo7NA/Ag==; _nano_fp=Xpmyn5PblpmYnpXJXT_D7RQKkfrUr0JibJ37jWRX; webp=1; jrpl=pNCxpiUyDAgMw3BrC5pTs42W2sMinWpv; njrpl=pNCxpiUyDAgMw3BrC5pTs42W2sMinWpv; dilx=_v6O0eCuamyGPmFdJ4nah; PDDAccessToken=E5VWOEGOQ3GXVGRBIAGGJ5VVTHJPERAMJWXHU2QGIABZ3M64BA7Q122098e; pdd_user_id=7702537668105; pdd_user_uin=JKZV7KLY767R2E72SMD7YW6L3Q_GEXDA; pdd_vds=gaLYNuGNEfbfnsEwaYiYENtemxPYmDENixIYNCPLyfiNmBITOxouyLaLmLQx",
            "Referer": "https://mobile.yangkeduo.com/relative_goods.html?__rp_name=search_catgoods_tab&opt_id=24117&opt1_id=9419&opt2_id=999999&opt_g=1&opt_type=3&opt_name=%E5%B8%A6%E9%B1%BC&_x_link_id=09c458e6f83f11c2c64ae47d60e19eb5&_x_goods_id=0&refer_tab=%5B999999%2C%209489%2C%209483%2C%2024117%2C%2024116%2C%2021494%5D&page_from=23&refer_page_name=psnl_verification&refer_page_id=10390_1756301803057_m43vx3dpgd&refer_page_sn=10390&page_id=23699_1756301821030_cpd0pzlaqu&list_id=ffe4jt0yfc&flip=0%3B0%3B0%3B0%3B7233fd43-181f-abd7-d791-d0b15c7ce59f%3B%2F180%3B0%3B0%3Bd400776d29e99ad1b9760af587d3beb7&sort_type=default&price_index=-1&filter="
        },
        "body": null,
        "method": "GET"
        });

        // console.log(await result.json());


         // Check if request was successful
        if (!result.ok) {
            throw new Error(`HTTP error! status: ${result.status}`);
        }

        const data = await result.json();
        
        // Log the data to console
        console.log('Fetched data:', data);

        // Create filename with timestamp
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `pinduoduo_products_${timestamp}.json`;
        const filepath = path.join(process.cwd(), 'data', filename);

        // Ensure data directory exists
        const dataDir = path.join(process.cwd(), 'data');
        try {
            await fs.access(dataDir);
        } catch {
            await fs.mkdir(dataDir, { recursive: true });
            console.log('Created data directory');
        }

        // Save to JSON file with pretty formatting
        await fs.writeFile(filepath, JSON.stringify(data, null, 2), 'utf8');
        
        console.log(`Data saved to: ${filepath}`);
        console.log(`Total products found: ${data.goods_list?.length || 0}`);
        
        // Save summary info as well
        const summary = {
            timestamp: new Date().toISOString(),
            total_products: data.goods_list?.length || 0,
            category: '24117', // 带鱼 (hairtail fish)
            search_term: '带鱼',
            has_error: !!data.error_code,
            error_code: data.error_code || null,
            filename: filename
        };

        const summaryPath = path.join(dataDir, 'fetch_summary.json');
        await fs.writeFile(summaryPath, JSON.stringify(summary, null, 2), 'utf8');
        console.log(`Summary saved to: ${summaryPath}`);

        return {
            success: true,
            data,
            filepath,
            summary
        };

    } catch (error) {
        console.error('Error fetching or saving data:', error.message);
        
        // Save error log
        const errorLog = {
            timestamp: new Date().toISOString(),
            error: error.message,
            stack: error.stack
        };

        const errorPath = path.join(process.cwd(), 'data', 'error_log.json');
        try {
            await fs.mkdir(path.join(process.cwd(), 'data'), { recursive: true });
            await fs.writeFile(errorPath, JSON.stringify(errorLog, null, 2), 'utf8');
            console.log(`Error log saved to: ${errorPath}`);
        } catch (writeError) {
            console.error('Could not save error log:', writeError.message);
        }

        return {
            success: false,
            error: error.message
        };
    }
}

fetchPro();