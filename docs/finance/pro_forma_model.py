import json, datetime
months=[]
y,m=2027,4
for i in range(36):
    months.append(f"{y}-{m:02d}"); m+=1
    if m>12: m=1;y+=1
SEAS={1:1.1,2:1.0,3:1.2,4:1.0,5:0.9,6:0.8,7:0.8,8:1.15,9:1.1,10:1.0,11:1.4,12:1.6}
LADDER=[(0,25.99),(1500,23.99),(2000,21.99),(3000,20.99),(5000,19.99),(10000,18.99)]
FUL=[(0,11.53),(1000,11.53),(1500,10.99),(2000,10.80),(3000,10.00),(5000,9.738),(10000,9.388)]
def interp(t,x):
    for (a,va),(b,vb) in zip(t,t[1:]):
        if x<=b: return va if x<=a else va+(vb-va)*(x-a)/(b-a)
    return t[-1][1]
SC={
 'Conservative':dict(found=200,addbase=70,addgrow=0.035,churn=0.07,cac=55,renew=0.6,dig=0.35,spons_end=750,kdp=0.6),
 'Base':dict(found=300,addbase=110,addgrow=0.04,churn=0.055,cac=45,renew=0.7,dig=0.5,spons_end=1500,kdp=1.0),
 'Upside':dict(found=450,addbase=160,addgrow=0.045,churn=0.045,cac=35,renew=0.8,dig=0.6,spons_end=2500,kdp=1.4),
}
SIB=1/(1-0.16)  # boxes per family
PRELAUNCH={'low':19392,'mid':32973,'high':46554}
def run(name,p):
    F=p['found']*SIB; G=0; D=0; rows=[]; list_price=25.99; dig_f=0
    pre=[]; cash=0
    spend=[.10,.15,.20,.20,.20,.15]; presale=[0,0,0,0,.5,.5]
    for k,lab in enumerate(['2026-10','2026-11','2026-12','2027-01','2027-02','2027-03']):
        cash += -PRELAUNCH['mid']*spend[k] + p['found']*275*presale[k]
        pre.append(dict(m=lab,cash=cash))
    founding_cash=p['found']*275
    for i,mo in enumerate(months):
        cm=int(mo[5:])
        if i==12: F=F*p['renew']; G+=F; F=0
        adds = p['addbase']*((1+p['addgrow'])**i)*SEAS[cm] if i>0 else p['addbase']*1.5
        G = G*(1-p['churn'])+adds
        boxes=F+G
        # ladder (sticky down)
        lp=[v for t,v in LADDER if boxes>=t][-1]; list_price=min(list_price,lp)
        ratio=list_price/25.99
        rev_print = G*23.47*ratio + F*22.92*ratio
        fees=0.0404*rev_print
        fulfil=interp(FUL,boxes)*boxes
        cs=0.30*boxes
        newcust=adds*0.84
        mkt=newcust*p['cac']
        # digital-only households
        dadds = adds*p['dig']*0.84
        D = D*(1-0.075)+dadds
        rev_dig=D*7.328
        dig_var=D*(0.05+0.15+0.40) + 0.30*boxes/SIB*0.20  # print hh using digital
        mkt_dig=dadds*35
        # sponsor children: ramp from Jun 2027 (i=2) linearly to spons_end at i=35
        sp = 0 if i<2 else p['spons_end']*((i-1)/34)**1.2
        rev_sp=sp*13.95; sp_var=sp*8.11
        # KDP from Jul 2027 (i=3): titles = 3 per month published to date; units
        kdp_units = 0 if i<3 else p['kdp']*(40+ 15*(i-2)) 
        rev_kdp=kdp_units*3.15
        kdp_cost = 0 if i<3 else 75+ 3*(i-2)*p['kdp'] # ads + per-title prep
        # fixed
        tot_rev=rev_print+rev_dig+rev_sp+rev_kdp
        appstle = 0 if rev_print<500 else 10 if rev_print<5000 else 30 if rev_print<15000 else 100 if rev_print<100000 else 300
        hosting = 45 if boxes<10000 else 150
        email = 0 if boxes<1000 else 150 if boxes<10000 else 700
        fixed_content=975+1240+83.33+130+450
        fixed_sw=39+appstle+hosting+email
        fixed_dig=345
        cogs=fulfil+fees+cs+dig_var+sp_var
        fixed=fixed_content+fixed_sw+fixed_dig
        mkt_total=mkt+mkt_dig+kdp_cost
        ebitda_pre=tot_rev-cogs-fixed-mkt_total
        give = max(0,(ebitda_pre-0.22*tot_rev)/0.78) if i>=6 else 0
        tot_rev_net=tot_rev-give
        ebitda=ebitda_pre-give
        # cash: founding revenue already collected pre-launch during months 0-11
        cash_in = tot_rev_net - (F*22.92*ratio if i<12 else 0)
        cash += cash_in - cogs - fixed - mkt_total
        rows.append(dict(m=mo,boxes=round(boxes),fam=round(boxes/SIB),dig=round(D),sp=round(sp),kdp=round(kdp_units),
          list=list_price,rev_print=rev_print,rev_dig=rev_dig,rev_sp=rev_sp,rev_kdp=rev_kdp,rev=tot_rev_net,rev_gross=tot_rev,give=give,ebitda_pre=ebitda_pre,
          fulfil=fulfil,fees=fees,cs=cs,dig_var=dig_var,sp_var=sp_var,cogs=cogs,fixed=fixed,fixed_content=fixed_content,fixed_sw=fixed_sw+fixed_dig,
          mkt=mkt_total,ebitda=ebitda,cash=cash))
    return pre,rows
out={}
for n,p in SC.items():
    pre,r=run(n,p); out[n]={'pre':pre,'rows':r}
    allcash=[x['cash'] for x in pre+r]
    print(n)
    for fy in range(3):
        s=r[fy*12:fy*12+12]
        rev=sum(x['rev'] for x in s); e=sum(x['ebitda'] for x in s); mk=sum(x['mkt'] for x in s)
        print(f" FY{fy+1} end boxes {s[-1]['boxes']:6} dig {s[-1]['dig']:5} sp {s[-1]['sp']:5} list {s[-1]['list']} rev {rev:10,.0f} ebitda {e:10,.0f} {e/rev:6.1%} mkt {mk:8,.0f} minCash {min(allcash):9,.0f} give {sum(x['give'] for x in s):8,.0f} pre {sum(x['ebitda_pre'] for x in s)/sum(x['rev_gross'] for x in s):6.1%} endcash {s[-1]['cash']:10,.0f}")
    be=[x['m'] for x in r if x['ebitda']>0]
    print("  first + EBITDA month", be[0] if be else None)
json.dump(out,open('/home/claude/rl/out.json','w'))
