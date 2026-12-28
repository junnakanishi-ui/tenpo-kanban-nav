# 開店の日：幕・のぼり・スタンド看板で先に開ける（着せ替えと同じ店・同じ角度）   n_open.py [d]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
import signs; from signs import *
SW={'banner':'gopen','nobori':'nb_go1','nobori2':'nb_go2','aboard':'ab_go'}; _A=signs.ART; signs.ART=lambda n:_A(SW.get(n,n))
dr=len(sys.argv)>1; reset(); setup(*((800,600,20) if dr else (1600,1200,56)),exposure=0.42,look='AgX - Medium High Contrast')
ctx=build('day')
for k in ('banner','nobori','stand'): signs.add(k,ctx)
cam(); render('n-open'+('-d' if dr else ''))
