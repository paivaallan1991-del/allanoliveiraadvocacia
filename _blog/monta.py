"""Atualiza o site inteiro e o sitemap. O modelo das páginas está em _site/."""
import os,runpy,sys
sys.argv=sys.argv[:1]
runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','_site','monta.py'),run_name='__main__')
